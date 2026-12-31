import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTax,
  selectCartTotal,
  selectCanCheckout,
  updateQuantity,
  removeFromCart,
} from '../store/slices/cartSlice.js';
import { openModal, setActivePage } from '../store/slices/uiSlice.js';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = useSelector(selectCartTax);
  const total = useSelector(selectCartTotal);
  const canCheckout = useSelector(selectCanCheckout);

  return (
    <section className="card">
      <div className="head-row">
        <div>
          <span className="pill">cartSlice • Memoized createSelector</span>
          <h1>Your Shopping Cart</h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() =>
              dispatch(
                openModal({
                  action: 'CLEAR_CART',
                  title: 'Clear entire cart?',
                  body: 'All customized pizzas and sides in your cart will be removed.',
                })
              )
            }
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add a customized pizza from the menu to enable checkout.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(setActivePage('menu'))}
          >
            Browse Pizza Menu
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-info">
                  <strong>{item.size} — {item.crust}</strong>
                  <small>Toppings: {item.toppings.length ? item.toppings.join(', ') : 'None'}</small>
                  {item.sides.length > 0 && <small>Sides: {item.sides.join(', ')}</small>}
                </div>
                <div className="qty-box sm">
                  <button type="button" onClick={() => dispatch(updateQuantity({ id: item.id, delta: -1 }))}>−</button>
                  <strong>{item.quantity}</strong>
                  <button type="button" onClick={() => dispatch(updateQuantity({ id: item.id, delta: 1 }))}>+</button>
                </div>
                <div className="cart-price">
                  ₹{item.unitPrice * item.quantity + item.sidesPrice}
                </div>
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-totals">
            <div><span>Subtotal</span><strong>₹{subtotal}</strong></div>
            <div><span>GST (5%)</span><strong>₹{tax}</strong></div>
            <div className="grand"><span>Total</span><strong>₹{total}</strong></div>
          </div>
        </>
      )}

      <div className="actions-row right">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => dispatch(setActivePage('menu'))}
        >
          + Add More Pizza
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!canCheckout}
          onClick={() => dispatch(setActivePage('checkout'))}
        >
          Proceed to Checkout →
        </button>
      </div>
    </section>
  );
}
