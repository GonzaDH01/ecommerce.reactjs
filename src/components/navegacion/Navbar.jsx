import './NavBar.css'
import logo from '../../assets/img/logo.jpg'
import CartWidget from '../CartWidget/CartWidget';


function NavBar() {
    return (

        <nav className="navbar">
            <img src={logo} className="logo" alt="" />
            <ul className="categorias">
                <li>Exterior</li>
                <li>Interior</li>
                <li>Accesorios</li>
            </ul>

            <CartWidget />

        </nav>
    );
}

export default NavBar