/* Sous-components */
import { PanierC } from  '../../panier/components/Panier';
/* Hooks */
import {useCartouchePanier} from '../hooks/useCartouchePanier'

export const CartouchePanier = () => {
  const { paniers } = useCartouchePanier(); // Hook personnalisé

  return (
    <div>
      Cartouche {paniers.length}
      {paniers.map((panier) => (
        <PanierC key={panier.id} panier={panier} />
      ))}
    </div>
  );
};
