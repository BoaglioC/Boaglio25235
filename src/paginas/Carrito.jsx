import { useContext } from 'react'; 
import { CarritoContext } from '../context/CarritoContext'; 
import { Row,Col, Container, Button, ButtonGroup} from 'react-bootstrap';

// Es un mensaje provisorio
const mensajeCompra= ()=>{
alert("Gracias por su compra (en construccion)!")
}

function Carrito() { 

    // Del CarritoContext solo me interesa el carrito y la posibilidad de vaciarlo
    const { carrito, vaciarCarrito } = useContext(CarritoContext); 
    return ( 
        <div> 
            <h1 style={{ textAlign:"center", marginTop:"2rem" }}>Su compra</h1> 
            {/* Si el carrito no esta vacio lo recorro e imprimo en la página
            como si fuera una tabla. Utilizo Filas y Columnas para que sea responsive.
            Si esta vacio, comunico por pantalla que esta vacio */}
            <Container fluid="md" >
                {/* Cabecera de la tabla */}
                    <Row  > 
                        <Col xs={1} className="text-center" style={{fontWeight:"bold"}}> Id.</Col>
                        <Col className="text-center" style={{fontWeight:"bold"}}> Nombre </Col>
                        <Col className="text-end" style={{fontWeight:"bold"}}> Precio</Col>
                    </Row>
                {/* Filas de la tabla */}
                {carrito.length > 0 ? (                   
                    <Container >
                        {carrito.map((producto) => ( 
                            <Row key={producto.id} > 
                                <Col xs={1} className="text-center"> {producto.id} </Col>
                                <Col className="text-start"> {producto.name}  </Col>
                                <Col  className="text-end"> ${producto.price} </Col>
                            </Row>))}  
                    </Container>             
            
            ) : ( <Row > 
                        <Col xs={1}> </Col>
                        <Col> Carrito vacío .</Col>
                        <Col > </Col>
                    </Row>)}
            </Container>  
            {/* Si el carrito no esta vacio habilito el boton de vaciar */}         
            {carrito.length > 0 && 
                <Container style={{margin:"2rem",textAlign:"center"}}>
                    <Row >
                        <Col>
                        <Button  onClick={vaciarCarrito} variant="primary" size="sm" className='ml-2'>Vaciar Carrito</Button>
                        </Col>
                        <Col>
                        <Button  onClick={mensajeCompra} variant="primary" size="sm" className='ml-2'>Confirmar compra</Button>
                        </Col>
                    </Row>
                </Container>
            } 
        </div> 
    ); 
} 
export default Carrito;





/* function Carrito(){
    return (
        <div>
            <br />
            <h1>MI CARRITO</h1>
            <h2>PAGINA EN CONSTRUCCION</h2>
            <br />
        </div>
    )

}

export default Carrito; */