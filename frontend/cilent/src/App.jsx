
import './App.css'
import Home from './Pages/HomePage/Home.jsx'
import StoreNavbar from './Components/Navbar/Navbar.jsx'
import Product from './Pages/Product/Product.jsx'
import CartPage from './Pages/CartPAge/CartPage.jsx'
import {Routes,Route} from 'react-router-dom'
function App() {
  

  return (
    <div style={{ overflow: 'hidden' }}>
      <StoreNavbar/>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/MyCart' element={<CartPage />} />
      </Routes>
    </div>
  )
}

export default App
