import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Home from "../pages/Home/Home";
import Cart from "../pages/Cart/Cart";
import NotFound from "../pages/NotFound/NotFound";
import Contact from "../pages/Contact/Contact";
import About from "../pages/About/About";
import Checkout from "../pages/Checkout/Checkout";
import Payment from "../pages/Payment/Payment";
import MainLayout from "../components/layout/MainLayout";
import Landing from "../pages/Landing/Landing";
export default function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<MainLayout />}>
       <Route path="/landing" element={<Landing />} />
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
      </Route>

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}