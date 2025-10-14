// Basado en el documento de la clase 8

import React, { createContext, useState } from 'react'; 

// Crear el contexto pars que podamos guradar la información
// para que luego nuestros componentes puedan accder a la misma
export const CarritoContext = createContext(); 
// Proveedor del contexto que sera el que englobe los componentes
// que deseamos que compartan o accedan a la información
export function CarritoProvider({ children }) 

{ 
    // Se crea el carrito e inicialmente es un array vacio
    const [carrito, setCarrito] = useState([]); 
    // Defino las funciones que deseo para mi carrito. Serian: agregar productos y vaciar el carrito
    const agregarCarrito = (producto) => { setCarrito([...carrito, producto]) }; 
    // Borra la lista de productos asignando el array vacio
    const vaciarCarrito = () => { setCarrito([]); }; 
    
    return ( 
        // Que comparto con los hijos: el carrito, agregar y vaciar el carrito
            <CarritoContext.Provider value={{ carrito, agregarCarrito, vaciarCarrito}}>
                {/* Esto significa que lo que este dentro de este context tendra acceso a la
                informacion de mi context*/}
                {children} 
            </CarritoContext.Provider> 
        ); 

}