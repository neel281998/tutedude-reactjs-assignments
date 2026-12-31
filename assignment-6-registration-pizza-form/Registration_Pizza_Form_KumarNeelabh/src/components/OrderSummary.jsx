export default function OrderSummary({
  sizeObj,
  crustObj,
  selectedToppings,
  selectedSides,
  quantity,
  fulfillment,
  pricing,
  showPreview,
}) {
  return (
    <aside className="card summary-card" aria-label="Order Summary">
      <div className="summary-head">
        <h3>{showPreview ? 'Order Preview' : 'Live Order Summary'}</h3>
        <span className="badge-soft">{fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
      </div>

      <ul className="summary-list">
        <li>
          <span>
            {sizeObj.label} Pizza &times; {quantity}
          </span>
          <strong>₹{sizeObj.price * quantity}</strong>
        </li>
        <li>
          <span>Crust: {crustObj.label}</span>
          <strong>{crustObj.price > 0 ? `₹${crustObj.price * quantity}` : 'Free'}</strong>
        </li>
        {selectedToppings.length > 0 && (
          <li>
            <span>Toppings ({selectedToppings.map((t) => t.label).join(', ')})</span>
            <strong>₹{pricing.toppingsTotal * quantity}</strong>
          </li>
        )}
        {selectedSides.length > 0 && (
          <li>
            <span>Sides ({selectedSides.map((s) => s.label).join(', ')})</span>
            <strong>₹{pricing.sidesTotal}</strong>
          </li>
        )}
        <li>
          <span>Delivery Fee</span>
          <strong>{pricing.deliveryFee > 0 ? `₹${pricing.deliveryFee}` : 'Free'}</strong>
        </li>
        <li>
          <span>GST (5%)</span>
          <strong>₹{pricing.tax}</strong>
        </li>
      </ul>

      <div className="summary-total">
        <span>Total Payable</span>
        <strong>₹{pricing.total}</strong>
      </div>
    </aside>
  );
}
