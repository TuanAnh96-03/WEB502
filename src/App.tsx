import { Route,Routes } from "react-router-dom"
import Home from "./pages/Home"
import Product from "./pages/Product"
import About from "./pages/About"
import Contact from "./pages/Contact"
import News from "./pages/News"
import ClientLayout from "./layouts/ClientLayout"
import AdminLayout from "./layouts/AdminLayout"
import ProductDetail from "./pages/ProductDetail"
import Carts from "./pages/Cart"


function App() {


  return (
   <>
      <Routes>
        <Route path="/" element={<ClientLayout/>}>
        <Route path="" element={<Home/>}  />
        <Route path="products" element={<Product/>}  />
        <Route path="products/:id" element={<ProductDetail/>}  />
        <Route path="cart" element={<Carts />} />
        <Route path="about" element={<About/>}  />
        <Route path="contact" element={<Contact/>}  />
        <Route path="news" element={<News/>}  />

        </Route>

        <Route path="/admin" element={<AdminLayout/>}>

        </Route>

       
        <Route path="*" element={<h1>Not found</h1>}  />
      </Routes>
   </>
  )
}

export default App
