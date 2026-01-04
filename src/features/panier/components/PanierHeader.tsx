import { FC } from 'react';
import {Panier} from '../../cartouchePanier/types/index'
/* Props */
type PanierProps = {
  panier: Panier;
};
export const PanierHeader:FC<PanierProps> = ({ panier }) => {
  return (
    <div>
      Entête
    </div>
  );
};
