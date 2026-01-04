// features/cart/hooks/useCart.ts
import { useState, useEffect } from 'react';
//import { calculateTotal } from '../utils/cartHelpers';

import {CartouchePanier} from '../types/index'

export const useCartouchePanier = () => {
  const [paniers, setCarts] = useState<CartouchePanier>([]);
  const totalAmount = 2;//calculateTotal(carts);
  const itemCount = paniers.reduce((acc, cart) => acc + cart.articles.length, 0);

  return { paniers, totalAmount, itemCount, setCarts };
};