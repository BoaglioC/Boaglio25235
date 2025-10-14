import React from 'react';
import logo from '../imagenes/LogoAvellaneda.png';
import { Link} from 'react-router-dom';
import { Container,Nav,Navbar} from 'react-bootstrap';
import "bootstrap-icons/font/bootstrap-icons.css";


function Header() {
  return (
    <Navbar bg='myBackground' variant='light' sticky='top' expand='lg'>
      <Container>
            <Navbar.Brand href="#">
              {/* Cargo la imagen y el texto del comercio */}
              <img className='milogo' src={logo} alt="Logo" />
              Electricidad Sur
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="m-auto ">
                {/* Se le dice a Nav.Link que use el Link de react-router-dom. Si no, no funciona el router
                entre paginas */}
                <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
                <Nav.Link as={Link} to="/ingresa">Ingresá</Nav.Link>
                <Nav.Link as={Link} to="/carrito"><i class="bi bi-cart4" style={{fontSize:"1.5rem", color:"black"}}></i></Nav.Link>
              </Nav>
            </Navbar.Collapse> 
      </Container>
    </Navbar>
  );
}

export default Header;