import { useState } from 'react';

function Sum() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const sum = Number(a) + Number(b);

  const handleReset = () => {
    setA(0);
    setB(0);
  };

  return (
    <div>
      <h2>Калькулятор суми</h2>
      
      <div>
        <label>Число A: </label>
        <input 
          type="number" 
          value={a} 
          onChange={(e) => setA(e.target.value)} 
        />
      </div>

      <div>
        <label>Число B: </label>
        <input 
          type="number" 
          value={b} 
          onChange={(e) => setB(e.target.value)} 
        />
      </div>

      <div>
        <strong>Результат: {sum}</strong>
      </div>

      <button 
        onClick={handleReset} 
      >
        Очистити
      </button>
    </div>
  );
}

export default Sum;