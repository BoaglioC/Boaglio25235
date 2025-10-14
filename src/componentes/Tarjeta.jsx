import {Card, Button} from 'react-bootstrap';

// Aqui agrego el Context debido a que tengo el boton para agregar productos
// al carrito
import { useContext } from 'react';
import { CarritoContext } from '../context/CarritoContext';

function Tarjeta(props){
// Recordar que el props tendra la siguiente estructura
// name= props.name
// imagen = props.imagen
// descripcion = props.descripcion
// id = props.id
// price = props.price

// Voy a usar el context del carrito
// Pero solo quiero la posibilidad de agregar cosas al carrito
const {agregarCarrito}=useContext( CarritoContext);

    return (
    // Fijo el tamaño de la tarjeta
    <Card style={{ width: '18rem', margin:'1rem' }}>
        {/* Cargo la imagen. La alternativa es poner el id */}
        <div style={{ width: '15rem', height: '12rem', margin:'1rem', textAlign:"center" }}>
        <Card.Img variant="top" src={props.imagen} alt={props.id} style={{ width: '80%',height:'80%' , objectFit:'contain' }}/>
        </div>
        <Card.Body>
          <Card.Title className='text-center fs-6 fw-bold'>{props.name}</Card.Title>
          <Card.Text className='text-center fs-6'> {props.descripcion} </Card.Text>
          <Card.Text className='text-center fs-6 fw-bold'> Precio: {props.price} </Card.Text>
        {/* Centro del boton a la tarjeta y que ocupe el ancho de la misma */}
          <div className="d-grid">
            {/* Cada vez que hago Click agrego a la lista del carrito un diccionario
            con el name, id y precio del producto y asi armo una lista de diccionarios (JSON)*/}
            <Button variant="primary" onClick={() => agregarCarrito({name: props.name, price: props.price, id: props.id} )}>Agregar</Button>
          </div>
        </Card.Body>
    </Card>
    )

} 


export default Tarjeta;