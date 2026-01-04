// features/cartouchePanier/types/index.ts
export interface Article {
  id: string;
  nom: string;
  quantity: number;
  prix: number;
}

export interface Panier {
  id: string;
  nom: string;
  articles: Article[];
}

export type CartouchePanier = Panier[];
