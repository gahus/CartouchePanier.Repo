/* Imports libs*/
import { FC } from 'react';
/* Types */
import { Panier } from '../../cartouchePanier/types/index'

import { PanierHeader } from './PanierHeader';
import { PanierArticleList } from './PanierArticleList';

/* Props */
type PanierProps = {
  panier: Panier;
};

export const PanierC:FC<PanierProps> = ({ panier }) => {
  return (
    <div>
      <PanierHeader panier={panier} />
      <PanierArticleList articles={panier.articles} />
    </div>
  );
};
