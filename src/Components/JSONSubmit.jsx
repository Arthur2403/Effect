import { useState } from 'react';

function JSONSubmit() {
  const [jsonToSubmit, setJsonToSubmit] = useState(null);

  async function postDataToApi(data) {
    console.log("Відправляємо на сервер:", data);
  }

  function handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries()); 
    
    setJsonToSubmit(data);
    postDataToApi(data);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input name="userName" placeholder="Ім'я" required />
        <input name="userEmail" placeholder="Email" required />
        
        <button type="submit">Відправити</button>
      </form>
      {jsonToSubmit && (
        <div>
          <p>Дані у стані: {jsonToSubmit.userName} ({jsonToSubmit.userEmail})</p>
        </div>
      )}
    </div>
  );
}

export default JSONSubmit;