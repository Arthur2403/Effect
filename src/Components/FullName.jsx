import { useState } from 'react';

function FullName() {
  const [firstName, setFirstName] = useState('Ivan');
  const [lastName, setLastName] = useState('Petrov');

  const fullName = `${firstName} ${lastName}`;

  return (
    <div>
      <h3>Профіль користувача</h3>
      
      <div>
        <label>Ім'я:</label>
        <input 
          type="text" 
          value={firstName} 
          onChange={(e) => setFirstName(e.target.value)} 
        />
      </div>

      <div>
        <label>Прізвище:</label>
        <input 
          type="text" 
          value={lastName} 
          onChange={(e) => setLastName(e.target.value)} 
        />
      </div>

      <hr />
      
      <div>
        <strong>Повне ім'я:</strong>
        <p>{fullName}</p>
      </div>
    </div>
  );
}

export default FullName;