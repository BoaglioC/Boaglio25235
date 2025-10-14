import './App.css';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Ingresa from './paginas/Ingresa';
import  Inicio from './paginas/Inicio';
import  Productos from './paginas/Productos';
import  Carrito from './paginas/Carrito';
import { StrictMode} from 'react';
import { CarritoProvider } from './context/CarritoContext';
import {BrowserRouter, Routes, Route } from 'react-router-dom'
// Importo los estilos de React Boostrap
import 'bootstrap/dist/css/bootstrap.min.css';

// Contiene el encabezado, el pie de página y el enrutamiento
function App() {
  
  return (
    <>
        <StrictMode>
          <CarritoProvider> 
          {/* Englobo con el context provider toda mi aplicacion  para que 
          todos mis componentes tengan acceso a la información del carrito */}
            <BrowserRouter > 
                  {/* El encabezado es comun a todas las páginas */}
                  <Header/>
                  {/* Defino las rutas */}
                  <div>
                    <Routes>
                      <Route  path="/" element={ <Inicio/>}/>
                      <Route  path="/productos" element={ <Productos/>}/>
                      <Route  path="/ingresa" element={ <Ingresa/>}/>
                      <Route  path="/carrito" element={ <Carrito/>}/>
                    </Routes>
                  </div>
                  {/* El pie de página es comun a todas las páginas */}
                  <Footer/>
              </BrowserRouter>
          </CarritoProvider>
        </StrictMode>

    </>
  )
}

export default App