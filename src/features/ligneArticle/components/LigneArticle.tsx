/* Imports libs*/
import { FC } from 'react';
/* Sous-components */
import { LigneArticleQuantite } from './LigneArticleQuantite';
/* Types */
import { Article } from '../../cartouchePanier/types/index'
/* Hooks */
import { useLigneArticle } from '../hooks/useLigneArticle'
/* Props */
type LigneArticleProps = {
  article: Article;
  /*increment: */
};

export const LigneArticle: FC<LigneArticleProps> = ({ article }) => {
  const { increment, decrement } = useLigneArticle(article.id);

  return (
    <div>
      <span>{article.nom}</span>
      <LigneArticleQuantite
        quantity={article.quantity}
        onIncrement={increment}
        onDecrement={decrement}
      />
    </div>
  );
};
