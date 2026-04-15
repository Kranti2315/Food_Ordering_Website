import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import OrderHistory from './pages/Orderhistory';
import ViewCart from './pages/Viewcart';
import AdminLogin from './pages/Adminlogin.js';
import AddItem from './pages/Additem.js';
import ViewOrder from './pages/Vieworder.js';
import Veg from './pages/Veg.js';
import NonVeg from './pages/Nonveg.js';
import Dessert from './pages/Dessert.js';
import Drinks from './pages/Drinks.js';
import Itemdetails from './pages/itemdetails.js';
import Footer from './pages/Footer.js';
import About from './pages/About.js';
import Feedback from './pages/Feedback.js';
import Feed from './pages/Feed.js';
import Contact from './pages/Contact.js';
import Charts from './pages/Charts.js';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navbar />}>
          <Route index element={<Home />}></Route>
          <Route path='register' element={<Register />}></Route>
          <Route path='login' element={<Login />}></Route>
          <Route path='ohistory' element={<OrderHistory />}></Route>
          <Route path='vcart' element={<ViewCart />}></Route>
          <Route path='alogin' element={<AdminLogin />}></Route>
          <Route path='additem' element={<AddItem />}></Route>
          <Route path='vieworder' element={<ViewOrder />}></Route>
          <Route path='nonveg' element={<NonVeg />}></Route>
          <Route path='veg' element={<Veg />}></Route>
          <Route path='dessert' element={<Dessert />}></Route>
          <Route path='drinks' element={<Drinks />}></Route>
          <Route path='itemdetails/:id' element={<Itemdetails />}></Route>
          <Route path='footer' element={<Footer />}></Route>
          <Route path='aboutus' element={<About />}></Route>
          <Route path='feedback' element={<Feedback />}></Route>
          <Route path='feed' element={<Feed />}></Route>
          <Route path='contact' element={<Contact />}></Route>
          <Route path='charts' element={<Charts />}></Route>



        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;