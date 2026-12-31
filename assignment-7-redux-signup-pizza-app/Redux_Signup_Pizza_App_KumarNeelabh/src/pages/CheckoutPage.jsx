import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartState,
  selectCartTotal,
  selectCanCheckout,
  submitOrder,
  resetCheckout,
} from '../store/slices/cartSlice.js';
import { selectUserState } from '../store/slices/userSlice.js';
import { setActivePage, addToast } from '../store/slices/uiSlice.js';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const cart = useSelector(selectCartState);
  const total = useSelector(selectCartTotal);
  const canCheckout = useSelector(selectCanCheckout);
  const { currentUser } = useSelector(selectUserState);

  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      submitOrder({
        address,
        paymentMethod,
        customerName: currentUser?.fullName || 'Guest Customer',
      })
    );
    if (submitOrder.fulfilled.match(res)) {
      dispatch(addToast({ message: `Order ${res.payload.orderId} confirmed!`, type: 'success' }));
    }
  };

  if (cart.checkoutStatus === 'success' && cart.lastOrder) {
    return (
      <section className="card center-card">
        <div className="status-icon">🍕</div>
        <h2>Order Confirmed!</h2>
        <p>
          Receipt ID: <strong>{cart.lastOrder.orderId}</strong> &bull; Total Paid:{' '}
          <strong>₹{cart.lastOrder.total}</strong>
        </p>
        <p className="muted">Delivering to: {cart.lastOrder.address} ({cart.lastOrder.paymentMethod})</p>
        <div className="actions-row center">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              dispatch(resetCheckout());
              dispatch(setActivePage('menu'));
            }}
          >
            Order Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="card form-shell">
      <div className="section-head">
        <span className="pill">Checkout Flow</span>
        <h1>Complete Your Order</h1>
        <p>Review your total and confirm delivery details.</p>
      </div>

      {!canCheckout ? (
        <div className="empty-state">
          <p>Your cart is currently empty. Add items before checking out.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => dispatch(setActivePage('menu'))}
          >
            Go to Pizza Menu
          </button>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="stack-form">
          <div className="field">
            <label htmlFor="chk-addr">Delivery Address</label>
            <textarea
              id="chk-addr"
              rows="3"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/Flat no., street, landmark, city..."
            />
          </div>

          <div className="field">
            <span className="lbl">Payment Method</span>
            <div className="radio-row">
              {['UPI', 'Credit / Debit Card', 'Cash on Delivery'].map((method) => (
                <label key={method} className="radio-pill">
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </div>

          {cart.checkoutError && <p className="err">{cart.checkoutError}</p>}

          <div className="total-line">
            <span>Total Payable (incl. 5% GST)</span>
            <strong>₹{total}</strong>
          </div>

          <div className="actions-row">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!canCheckout || cart.checkoutStatus === 'loading'}
            >
              {cart.checkoutStatus === 'loading' ? 'Processing Order...' : `Confirm Order • ₹${total}`}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
