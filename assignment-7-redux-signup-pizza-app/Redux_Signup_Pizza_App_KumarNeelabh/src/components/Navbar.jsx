import { useDispatch, useSelector } from 'react-redux';
import { setActivePage, selectUI } from '../store/slices/uiSlice.js';
import { selectCartItemCount } from '../store/slices/cartSlice.js';
import { selectUserState, logout } from '../store/slices/userSlice.js';

export default function Navbar() {
  const dispatch = useDispatch();
  const { activePage } = useSelector(selectUI);
  const cartCount = useSelector(selectCartItemCount);
  const { currentUser } = useSelector(selectUserState);

  const navItems = [
    { id: 'signup', label: 'Signup' },
    { id: 'menu', label: 'Pizza Menu' },
    { id: 'cart', label: `Cart (${cartCount})` },
    { id: 'checkout', label: 'Checkout' },
  ];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="brand-mark">R</span>
          <div>
            <strong>Redux Pizza Hub</strong>
            <small>Redux Toolkit &bull; Kumar Neelabh</small>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
              onClick={() => dispatch(setActivePage(item.id))}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="user-area">
          {currentUser ? (
            <>
              <span className="user-chip">{currentUser.fullName}</span>
              <button
                type="button"
                className="btn-link"
                onClick={() => dispatch(logout())}
              >
                Logout
              </button>
            </>
          ) : (
            <span className="guest-tag">Guest Mode</span>
          )}
        </div>
      </div>
    </header>
  );
}
