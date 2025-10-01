import NavBar from './components/navegacion/Navbar.jsx'
import ItemListContainer from './components/ItemListContainer/ItemListContainer.jsx'
import './App.css'

function App() {

  return (

    <div className='app'>
      <NavBar />
      <ItemListContainer greeting={"Bienvenidos a mi ecommerse"}/>
      
    </div>
  )

}

export default App
