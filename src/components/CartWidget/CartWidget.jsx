import carrito from '../../assets/img/carrito.png'
import './Cartwidget.css'

const Cartwidget = () => {

    return (
        <div className='cart-widget'>
            <img src={carrito} alt="" className='cart-icon' />
            <p>2</p>
        </div>
    )
}

export default Cartwidget