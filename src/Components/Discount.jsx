import { useState } from 'react';

function Discount() {
  const [cardType, setCardType] = useState('gold');
  const [customDiscount, setCustomDiscount] = useState(0);

  const discount = cardType === 'gold' ? 20 : Number(customDiscount);
  const finalPrice = 100 - discount;

  return (
    <div>
      <h3>Розрахунок знижки</h3>
      
      <div>
        <label>Тип картки: </label>
        <select value={cardType} onChange={(e) => setCardType(e.target.value)}>
          <option value="gold">Gold (20%)</option>
          <option value="regular">Звичайна (своя знижка)</option>
        </select>
      </div>

      {cardType === 'regular' && (
        <div>
          <label>Введіть вашу знижку (%): </label>
          <input 
            type="number" 
            value={customDiscount} 
            onChange={(e) => setCustomDiscount(e.target.value)} 
          />
        </div>
      )}

      <hr />
      <div>
        <p>Поточна знижка: <strong>{discount}%</strong></p>
        <p>Фінальна ціна: <strong>{finalPrice} грн</strong></p>
      </div>
    </div>
  );
}

export default Discount;