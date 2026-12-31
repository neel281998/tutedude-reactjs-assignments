import { useSelector } from 'react-redux';
import { selectUI } from './store/slices/uiSlice.js';
import Navbar from './components/Navbar.jsx';
import ToastContainer from './components/ToastContainer.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import SignupPage from './pages/SignupPage.jsx';
import MenuPage from './pages/MenuPage.jsx';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';

export default function App() {
  const { activePage } = useSelector(selectUI);

  return (
    <div className="page">
      <Navbar />
      <main className="container">
        {activePage === 'signup' && <SignupPage />}
        {activePage === 'menu' && <MenuPage />}
        {activePage === 'cart' && <CartPage />}
        {activePage === 'checkout' && <CheckoutPage />}
      </main>
      <footer className="footer">
        <div className="footer-inner">Pizza Store &middot; React Assignment 7</div>
      </footer>
      <ToastContainer />
      <ConfirmModal />
    </div>
  );
}
