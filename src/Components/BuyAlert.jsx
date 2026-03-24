import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

function BuyAlert() {
  const [cart, setCart] = useState([]);

  function buyItem(item) {
    setCart([...cart, item]);
    
    toast.success(`Товар "${item}" додано до кошика!`, {
      duration: 2000,
      position: 'top-right',
    });
  }

  return (
    <div>
      <Toaster />

      <h3>Магазин</h3>
      <button onClick={() => buyItem('Apple')}>Купити Яблуко</button>
      <button onClick={() => buyItem('Banana')}>Купити Банан</button>

      <hr />
      <p>Товарів у кошику: {cart.length}</p>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default BuyAlert;