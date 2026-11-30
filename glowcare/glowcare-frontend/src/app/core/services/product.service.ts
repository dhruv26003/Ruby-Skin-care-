import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product, ProductsResponse, ProductDetailResponse, Category } from '../models/product.model';
import { AuthService } from './auth.service';

export interface ProductFilterParams {
  search?: string;
  category?: string;
  skinConcern?: string;
  skinType?: string;
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
}

const FALLBACK_CATEGORIES: Category[] = [
  {
    id: 'cat_cleansers',
    name: 'Cleansers',
    slug: 'cleansers',
    description: 'Gentle, pH-balanced facial cleansers that melt away impurities without stripping moisture.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_toners',
    name: 'Toners & Essences',
    slug: 'toners',
    description: 'Hydrating, balancing toners enriched with botanical extracts to prime and prep your skin.',
    image: 'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_serums',
    name: 'Serums & Ampoules',
    slug: 'serums',
    description: 'Targeted active formulations engineered with Vitamin C, Niacinamide, and Hyaluronic Acid.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_moisturizers',
    name: 'Moisturizers & Creams',
    slug: 'moisturizers',
    description: 'Ceramide-rich barrier repair creams and weightless gel hydrators for all skin types.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_sunscreens',
    name: 'Sun Protection',
    slug: 'sunscreens',
    description: 'Broad-spectrum mineral and chemical SPF formulations with invisible, weightless finishes.',
    image: 'https://images.unsplash.com/photo-1598662957563-ee4965d4d72c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_masks',
    name: 'Face Masks',
    slug: 'masks',
    description: 'Revitalizing overnight masks, soothing clay treatments, and bio-cellulose sheet masks.',
    image: 'https://images.unsplash.com/photo-1567928815116-f36894086ea7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'cat_lipcare',
    name: 'Lip Care',
    slug: 'lip-care',
    description: 'Peptide-infused balms and nourishing lip sleeping masks for plush, hydrated lips.',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'
  }
];

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod_01',
    _id: 'prod_01',
    name: 'Radiance C+ Brightening Elixir Serum',
    slug: 'radiance-c-brightening-elixir-serum',
    category: 'Serums & Ampoules',
    categorySlug: 'serums',
    price: 1499.0,
    salePrice: 1299.0,
    onSale: true,
    rating: 4.9,
    reviewCount: 142,
    shortDescription: '15% stabilized Vitamin C with Ferulic Acid and Kakadu Plum extract.',
    description: 'An advanced clinical antioxidant treatment formulated with 15% pure L-Ascorbic Acid, Alpha Tocopherol, and Ferulic Acid. Neutralizes free radicals and restores luminous glow.',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['15% L-Ascorbic Acid', 'Kakadu Plum', 'Ferulic Acid', 'Panthenol'],
    benefits: ['Fades dark spots', 'Promotes collagen', 'Environmental shield'],
    usageInstructions: 'Press 4-5 drops onto cleansed face and neck every morning.',
    skinTypes: ['All Skin Types', 'Normal', 'Dull Skin'],
    skinConcerns: ['Dark Spots', 'Uneven Skin Tone', 'Dullness'],
    stock: 45,
    isFeatured: true,
    isBestseller: true,
    isNewArrival: false,
    size: '30 ml / 1.0 fl. oz.'
  },
  {
    id: 'prod_02',
    _id: 'prod_02',
    name: 'Cloud Hydration Barrier Repair Cream',
    slug: 'cloud-hydration-barrier-repair-cream',
    category: 'Moisturizers & Creams',
    categorySlug: 'moisturizers',
    price: 1599.0,
    onSale: false,
    rating: 4.8,
    reviewCount: 98,
    shortDescription: 'Multi-ceramide and squalane restorative cloud cream for lipid protection.',
    description: 'Formulated with a biomimetic lipid complex featuring 5 essential ceramides, plant-derived squalane, and soothing colloidal oatmeal. Deeply restores the moisture barrier.',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['5 Ceramides', 'Plant Squalane', 'Colloidal Oat Flour', 'Centella Asiatica'],
    benefits: ['Repairs damaged barrier in 72h', '24h continuous hydration'],
    usageInstructions: 'Smooth generous amount over face and neck morning and evening.',
    skinTypes: ['Dry', 'Sensitive', 'Normal', 'Compromised Barrier'],
    skinConcerns: ['Dryness', 'Redness', 'Dehydration'],
    stock: 60,
    isFeatured: true,
    isBestseller: true,
    isNewArrival: false,
    size: '50 ml / 1.7 oz.'
  },
  {
    id: 'prod_03',
    _id: 'prod_03',
    name: 'Gentle Calming Matcha Cleansing Gel',
    slug: 'gentle-calming-matcha-cleansing-gel',
    category: 'Cleansers',
    categorySlug: 'cleansers',
    price: 899.0,
    salePrice: 749.0,
    onSale: true,
    rating: 4.7,
    reviewCount: 86,
    shortDescription: 'Antioxidant-dense green tea cleanser maintaining natural pH 5.5 balance.',
    description: 'A soothing, sulfate-free jelly cleanser formulated with organic Uji matcha extract, willow bark, and hydrating hyaluronic acid. Lifts away impurities without stripping.',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1567928815116-f36894086ea7?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['Green Tea Leaf Water', 'Coco-Glucoside', 'Willow Bark Extract'],
    benefits: ['Non-stripping clean', 'Balances sebum and calms irritation'],
    usageInstructions: 'Massage onto damp skin for 60 seconds, rinse thoroughly with lukewarm water.',
    skinTypes: ['Oily', 'Combination', 'Sensitive', 'Acne-Prone'],
    skinConcerns: ['Acne', 'Clogged Pores', 'Sensitivity'],
    stock: 50,
    isFeatured: true,
    isBestseller: true,
    isNewArrival: false,
    size: '150 ml / 5.1 fl. oz.'
  },
  {
    id: 'prod_04',
    _id: 'prod_04',
    name: 'Invisible Sheer Mineral SPF 50+',
    slug: 'invisible-sheer-mineral-spf-50',
    category: 'Sun Protection',
    categorySlug: 'sunscreens',
    price: 1299.0,
    onSale: false,
    rating: 4.9,
    reviewCount: 112,
    shortDescription: '100% Non-nano zinc oxide mineral shield with zero white cast.',
    description: 'Weightless velvet fluid sunscreen enriched with Green Tea and Niacinamide. Broad-spectrum protection that leaves a velvety, semi-matte finish.',
    images: [
      'https://images.unsplash.com/photo-1598662957563-ee4965d4d72c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['18% Non-Nano Zinc Oxide', 'Niacinamide', 'Green Tea Extract'],
    benefits: ['Broad spectrum UVA/UVB', 'No white cast or pilling'],
    usageInstructions: 'Apply liberally 15 minutes before sun exposure as final skincare step.',
    skinTypes: ['All Skin Types', 'Sensitive', 'Normal'],
    skinConcerns: ['Sun Damage', 'Hyperpigmentation'],
    stock: 52,
    isFeatured: true,
    isBestseller: true,
    isNewArrival: false,
    size: '50 ml / 1.7 fl. oz.'
  },
  {
    id: 'prod_05',
    _id: 'prod_05',
    name: 'Phyto-Retinol Bakuchiol Night Nectar',
    slug: 'phyto-retinol-bakuchiol-night-nectar',
    category: 'Serums & Ampoules',
    categorySlug: 'serums',
    price: 1799.0,
    salePrice: 1599.0,
    onSale: true,
    rating: 4.9,
    reviewCount: 76,
    shortDescription: '2% Natural Bakuchiol alternative to retinol without redness or peeling.',
    description: 'Gentle plant-derived cellular renewal nectar infused with botanical squalane and rosehip oil. Accelerates epidermal turnover while preserving skin comfort.',
    images: [
      'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['2% Pure Bakuchiol', 'Rosehip Seed Oil', 'Squalane'],
    benefits: ['Fades fine lines', 'Promotes cellular renewal without irritation'],
    usageInstructions: 'Warm 3 drops between fingers and gently press into skin before bedtime.',
    skinTypes: ['All Skin Types', 'Sensitive', 'Mature'],
    skinConcerns: ['Fine Lines', 'Loss of Elasticity', 'Uneven Texture'],
    stock: 35,
    isFeatured: true,
    isBestseller: false,
    isNewArrival: true,
    size: '30 ml / 1.0 fl. oz.'
  },
  {
    id: 'prod_06',
    _id: 'prod_06',
    name: 'Centella Asiatica Calming Mist Essence',
    slug: 'centella-asiatica-calming-mist-essence',
    category: 'Toners & Essences',
    categorySlug: 'toners',
    price: 1099.0,
    onSale: false,
    rating: 4.8,
    reviewCount: 41,
    shortDescription: 'Pure Cica extract and green tea micro-mist for instant calming relief.',
    description: 'Soothes stressed, overheated skin while flooding dermal layers with hydration and microbiome support.',
    images: [
      'https://images.unsplash.com/photo-1608248597359-5484839e99eb?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['85% Centella Asiatica', 'Allantoin', 'Green Tea Extract'],
    benefits: ['Instant redness relief', 'Restores epidermal pH'],
    usageInstructions: 'Mist over face after cleansing or throughout the day.',
    skinTypes: ['Sensitive', 'Reactive', 'Combination'],
    skinConcerns: ['Redness', 'Irritation'],
    stock: 40,
    isFeatured: false,
    isBestseller: false,
    isNewArrival: true,
    size: '100 ml / 3.4 fl. oz.'
  },
  {
    id: 'prod_07',
    _id: 'prod_07',
    name: 'Matcha & French Green Clay Purifying Mask',
    slug: 'matcha-french-green-clay-purifying-mask',
    category: 'Face Masks',
    categorySlug: 'masks',
    price: 1399.0,
    salePrice: 1199.0,
    onSale: true,
    rating: 4.7,
    reviewCount: 32,
    shortDescription: 'Detoxifying matcha clay mask that decongests pores without parching skin.',
    description: 'French Montmorillonite clay gently draws out impurities while matcha shields skin with potent polyphenols.',
    images: [
      'https://images.unsplash.com/photo-1567928815116-f36894086ea7?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['French Green Clay', 'Ceremonial Matcha', 'Spirulina'],
    benefits: ['Unclogs congested pores', 'Clarifies sebum'],
    usageInstructions: 'Apply even layer, leave for 10-12 minutes, rinse with warm water.',
    skinTypes: ['Oily', 'Combination', 'Congested'],
    skinConcerns: ['Enlarged Pores', 'Blemishes'],
    stock: 35,
    isFeatured: false,
    isBestseller: false,
    isNewArrival: true,
    size: '75 ml / 2.5 oz.'
  },
  {
    id: 'prod_08',
    _id: 'prod_08',
    name: 'Peptide Lip Recovery Balm with Agave Nectar',
    slug: 'peptide-lip-recovery-balm',
    category: 'Lip Care',
    categorySlug: 'lip-care',
    price: 699.0,
    onSale: false,
    rating: 4.9,
    reviewCount: 54,
    shortDescription: 'Plumping palmitoyl tripeptide and shea butter overnight cushion balm.',
    description: 'Intensively restores chapped lips, delivering supple, plush softness with non-sticky shine.',
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80'
    ],
    ingredients: ['Tripeptide-1', 'Organic Agave', 'Shea Butter'],
    benefits: ['Deep overnight repair', 'Volumizes lip texture'],
    usageInstructions: 'Apply generously to lips as needed or before sleep.',
    skinTypes: ['All Skin Types'],
    skinConcerns: ['Chapped Lips', 'Dehydration'],
    stock: 60,
    isFeatured: false,
    isBestseller: false,
    isNewArrival: true,
    size: '15 ml / 0.5 oz.'
  }
];

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private readonly apiUrl = 'http://localhost:5000/api';

  public getProducts(params?: ProductFilterParams): Observable<ProductsResponse> {
    let httpParams = new HttpParams();

    if (params) {
      if (params.search) httpParams = httpParams.set('search', params.search);
      if (params.category && params.category !== 'all') httpParams = httpParams.set('category', params.category);
      if (params.skinConcern && params.skinConcern !== 'all') httpParams = httpParams.set('skinConcern', params.skinConcern);
      if (params.skinType && params.skinType !== 'all') httpParams = httpParams.set('skinType', params.skinType);
      if (params.minPrice) httpParams = httpParams.set('minPrice', params.minPrice.toString());
      if (params.maxPrice) httpParams = httpParams.set('maxPrice', params.maxPrice.toString());
      if (params.onSale) httpParams = httpParams.set('onSale', 'true');
      if (params.sort) httpParams = httpParams.set('sort', params.sort);
      if (params.page) httpParams = httpParams.set('page', params.page.toString());
      if (params.limit) httpParams = httpParams.set('limit', params.limit.toString());
    }

    return this.http.get<ProductsResponse>(`${this.apiUrl}/products`, { params: httpParams }).pipe(
      catchError(() => {
        let filtered = [...FALLBACK_PRODUCTS];

        if (params?.search) {
          const q = params.search.toLowerCase();
          filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
        }
        if (params?.category && params.category !== 'all') {
          filtered = filtered.filter(p => p.categorySlug === params.category || p.category.toLowerCase().includes(params.category!.toLowerCase()));
        }
        if (params?.skinConcern && params.skinConcern !== 'all') {
          filtered = filtered.filter(p => p.skinConcerns?.some(c => c.toLowerCase() === params.skinConcern!.toLowerCase()));
        }
        if (params?.skinType && params.skinType !== 'all') {
          filtered = filtered.filter(p => p.skinTypes?.some(t => t.toLowerCase() === params.skinType!.toLowerCase()));
        }
        if (params?.maxPrice) {
          filtered = filtered.filter(p => (p.salePrice || p.price) <= params.maxPrice!);
        }
        if (params?.onSale) {
          filtered = filtered.filter(p => p.onSale);
        }

        const fallback: ProductsResponse = {
          success: true,
          count: filtered.length,
          products: filtered,
          total: filtered.length,
          page: params?.page || 1,
          limit: params?.limit || 9,
          totalPages: Math.ceil(filtered.length / (params?.limit || 9)) || 1
        };
        return of(fallback);
      })
    );
  }

  public getProductById(id: string): Observable<ProductDetailResponse> {
    return this.http.get<ProductDetailResponse>(`${this.apiUrl}/products/${id}`).pipe(
      catchError(() => {
        const found = FALLBACK_PRODUCTS.find(p => p.id === id || p._id === id || p.slug === id) || FALLBACK_PRODUCTS[0];
        const related = FALLBACK_PRODUCTS.filter(p => p.id !== found.id).slice(0, 4);
        const fallbackDetail: ProductDetailResponse = {
          success: true,
          product: found,
          related: related
        };
        return of(fallbackDetail);
      })
    );
  }

  public getFeaturedProducts(): Observable<{ success: boolean; products: Product[] }> {
    return this.http.get<{ success: boolean; products: Product[] }>(`${this.apiUrl}/products/featured`).pipe(
      catchError(() => of({ success: true, products: FALLBACK_PRODUCTS.filter(p => p.isFeatured) }))
    );
  }

  public getBestsellers(): Observable<{ success: boolean; products: Product[] }> {
    return this.http.get<{ success: boolean; products: Product[] }>(`${this.apiUrl}/products/bestsellers`).pipe(
      catchError(() => of({ success: true, products: FALLBACK_PRODUCTS.filter(p => p.isBestseller) }))
    );
  }

  public getNewArrivals(): Observable<{ success: boolean; products: Product[] }> {
    return this.http.get<{ success: boolean; products: Product[] }>(`${this.apiUrl}/products/new-arrivals`).pipe(
      catchError(() => of({ success: true, products: FALLBACK_PRODUCTS.filter(p => p.isNewArrival) }))
    );
  }

  public getCategories(): Observable<{ success: boolean; categories: Category[] }> {
    return this.http.get<{ success: boolean; categories: Category[] }>(`${this.apiUrl}/categories`).pipe(
      catchError(() => of({ success: true, categories: FALLBACK_CATEGORIES }))
    );
  }

  // Admin Methods
  public createProduct(productData: Partial<Product>): Observable<{ success: boolean; product: Product }> {
    return this.http.post<{ success: boolean; product: Product }>(
      `${this.apiUrl}/products`,
      productData,
      { headers: this.auth.getAuthHeaders() }
    );
  }

  public updateProduct(id: string, productData: Partial<Product>): Observable<{ success: boolean; product: Product }> {
    return this.http.put<{ success: boolean; product: Product }>(
      `${this.apiUrl}/products/${id}`,
      productData,
      { headers: this.auth.getAuthHeaders() }
    );
  }

  public deleteProduct(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(
      `${this.apiUrl}/products/${id}`,
      { headers: this.auth.getAuthHeaders() }
    );
  }
}
