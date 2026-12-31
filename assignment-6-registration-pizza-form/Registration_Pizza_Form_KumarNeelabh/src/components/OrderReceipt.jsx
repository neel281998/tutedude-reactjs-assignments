export default function OrderReceipt({ receipt, onNewOrder }) {
  return (
    <section className="card success-card" aria-live="polite">
      <div className="success-icon pizza-icon">🍕</div>
      <h2>Order Confirmed!</h2>
      <p>
        Mario&apos;s kitchen has started preparing your order. Receipt ID:{' '}
        <strong>{receipt.orderId}</strong>
      </p>

      <div className="receipt-grid">
        <div><span>Customer</span><strong>{receipt.customerName}</strong></div>
        <div><span>Fulfillment</span><strong>{receipt.fulfillment}</strong></div>
        <div><span>Pizza</span><strong>{receipt.size} ({receipt.crust}) &times; {receipt.quantity}</strong></div>
        <div><span>Placed At</span><strong>{receipt.placedAt}</strong></div>
        <div><span>Toppings</span><strong>{receipt.toppings.length ? receipt.toppings.join(', ') : 'None'}</strong></div>
        <div><span>Sides</span><strong>{receipt.sides.length ? receipt.sides.join(', ') : 'None'}</strong></div>
        {receipt.address && (
          <div className="span-2"><span>Delivery Address</span><strong>{receipt.address}</strong></div>
        )}
      </div>

      <div className="receipt-total">
        <span>Total Paid (incl. 5% GST)</span>
        <strong>₹{receipt.total}</strong>
      </div>

      <div className="actions-row center">
        <button type="button" className="btn btn-primary" onClick={onNewOrder}>
          Place Another Order
        </button>
      </div>
    </section>
  );
}
