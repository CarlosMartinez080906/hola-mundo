import React, { useState } from 'react';
import './App.css';

function App() {
  const [nombre, setNombre] = useState('');
  const [saludo, setSaludo] = useState('Hola Mundo');

  const manejarCambio = (e) => {
    setNombre(e.target.value);
  };

  const actualizarSaludo = () => {
    setSaludo(`Hola ${nombre}`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20%' }}>
      <h1>{saludo}</h1>
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={manejarCambio}
        style={{ padding: '10px', fontSize: '16px', marginTop: '20px' }}
      />
      <br />
      <button
        onClick={actualizarSaludo}
        style={{ padding: '10px 20px', fontSize: '16px', marginTop: '10px', cursor: 'pointer' }}
      >
        Actualizar Saludo
      </button>
    </div>
  );
}

export default App;
