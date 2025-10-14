import { Container, Form, Button } from 'react-bootstrap';

//Es una funcion para mandar un mensaje basico por pantalla
function mensaje() { 
  alert('Ingreso (En construcción)!')};

function Ingresa(){
    return (
        <div style={{margin:'1rem'}} >
            {/* Formulario para habilitar los usuarios. Posibilidad de 
            ingresar otros productos o confirmar compras. 
            Se implementara mas adelante */}
            <Container style={{maxWidth:"20rem"}}>

            <Form>
                <Form.Group className="mb-3" >
                    <Form.Label>Usuario</Form.Label>
                    <Form.Control  type="input" placeholder="Usuario"/>
                </Form.Group>

                 <Form.Group className="mb-3" >
                    <Form.Label>Clave</Form.Label>
                    <Form.Control  type="password" placeholder="Clave"/>
                </Form.Group>

                <Form.Text id="passwordHelpBlock" muted>
                    Su clave debe ser de 8-20 a caracteres alfanumericos
                </Form.Text>
                <br />
                <Button type="submit" onClick={mensaje}>Ingresar</Button>
            </Form>
            </Container>
            
        </div>
    )

}

export default Ingresa;

