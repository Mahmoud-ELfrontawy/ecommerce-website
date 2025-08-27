import BtmHeader from "./components/header/BtmHeader"
import TopHeader from "./components/header/TopHeader"
import Home from "./page/home/Home"
import { Route, Routes } from "react-router"
import ProductDetails from "./page/productDetails/ProductDetails"
import Cart from "./page/cart/Cart"
import CartNotFound from "./page/cart/CartNotFound"
import { Toaster } from "react-hot-toast"
import ScrollToTop from "./components/ScrollToTop"
import { AnimatePresence } from "framer-motion"
import CategoryPage from "./page/CategoryPage/CategoryPage"
import SearchResults from "./page/SearchResults"
import Login from "./components/header/LoginAndRegister/Login"
import Register from "./components/header/LoginAndRegister/register"
import Favorite from "./page/favorite/Favorite"
import Footer from "./page/Footer/footer"

function App() {
  return (
    <div>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>

      <Toaster position="bottom-right" toastOptions={{
        style: {
          background: '#e9e9e9',
          borderRadius: '5px',
          padding: '14px'
        }
      }} />


      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<CartNotFound />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/Favorite" element={<Favorite />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/category/:category" element={<CategoryPage />} />
        </Routes>
      </AnimatePresence>

            <Footer/>
    </div>
  )
}

export default App