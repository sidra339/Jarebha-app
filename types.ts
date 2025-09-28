export enum Language {
  EN = 'en',
  AR = 'ar',
}

export interface StyleRecommendation {
  category: 'Shoes' | 'Bag' | 'Jewelry' | 'Scarf' | 'Accessory' | 'General' | 'Occasion' | 'Makeup';
  tip: string;
}

export interface StyleRecommendations {
  colorPalette: string[];
  recommendations: StyleRecommendation[];
}