/* Imports libs*/
import { FC } from 'react';

/* Props */
type LigneArticleProps = {
  quantity: number;
  onIncrement: any;
  onDecrement: any;
};
export const LigneArticleQuantite: FC<LigneArticleProps> = ({ quantity, onIncrement, onDecrement }) =>{

return (
    <div>
        <button onClick={onDecrement}>-</button>
        <span>{quantity}</span>
        <button onClick={onIncrement}>+</button>
    </div>
)

};