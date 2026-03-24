import { useState } from 'react';

function VisibleList() {
  const [items] = useState(['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple']);
  const [query, setQuery] = useState('');

  const visibleItems = items.filter((item) => 
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h3>Пошук фруктів</h3>
      
      <input
        type="text"
        placeholder="Почніть писати..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {visibleItems.length > 0 ? (
        <ul>
          {visibleItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>Нічого не знайдено</p>
      )}
    </div>
  );
}

export default VisibleList;