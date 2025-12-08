import React from 'react'; // Importa la biblioteca React para construir interfaces de usuario
import ReactDOM from 'react-dom/client'; // Importa ReactDOM para interactuar con el DOM
import './index.css'; // Importa los estilos globales de la aplicación
import App from './App'; // Importa el componente principal de la aplicación
import reportWebVitals from './reportWebVitals'; // Importa una herramienta para medir el rendimiento de la aplicación

// Crea el punto de entrada principal de la aplicación en el elemento con id 'root'
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode> {/* Activa verificaciones adicionales en el modo estricto de React */}
    <App /> {/* Renderiza el componente principal de la aplicación */}
  </React.StrictMode>
);

// Si deseas medir el rendimiento de tu aplicación, puedes pasar una función
// para registrar resultados (por ejemplo: reportWebVitals(console.log))
reportWebVitals(); // Llama a la función para medir el rendimiento
