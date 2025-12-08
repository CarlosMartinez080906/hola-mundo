import React, { useState } from 'react'; // Importa React y el hook useState para manejar el estado del componente
import './App.css'; // Importa los estilos específicos para este componente

function App() {
  // Define el estado 'nombre' para almacenar el nombre ingresado por el usuario
  // Define el estado 'saludo' para almacenar el mensaje de saludo
  const [nombre, setNombre] = useState('');
  const [saludo, setSaludo] = useState('Hola Mundo');

  // Maneja el cambio en el campo de entrada y actualiza el estado 'nombre'
  const manejarCambio = (e) => {
    setNombre(e.target.value);
  };

  // Actualiza el estado 'saludo' con el nombre ingresado
  const actualizarSaludo = () => {
    setSaludo(`Hola ${nombre}`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20%' }}> {/* Contenedor principal con estilos en línea */}
      <h1>{saludo}</h1> {/* Muestra el saludo dinámico */}
      <input
        type="text"
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={manejarCambio}
        style={{ padding: '10px', fontSize: '16px', marginTop: '20px' }} // Estilos en línea para el campo de entrada
      />
      <br />
      <button
        onClick={actualizarSaludo}
        style={{ padding: '10px 20px', fontSize: '16px', marginTop: '10px', cursor: 'pointer' }} // Estilos en línea para el botón
      >
        Actualizar Saludo
      </button>
    </div>
  );
}

export default App; // Exporta el componente para que pueda ser utilizado en otros archivos
