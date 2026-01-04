import { FC } from 'react';
import {Article} from '../../cartouchePanier/types/index'
/* Props */
type PanierArticleListProps = {
  articles: Article[];
};
export const PanierArticleList:FC<PanierArticleListProps> = ({ articles }) => {
  return (
    <div>
      Liste des articles: Map à faire!
    </div>
  );
};