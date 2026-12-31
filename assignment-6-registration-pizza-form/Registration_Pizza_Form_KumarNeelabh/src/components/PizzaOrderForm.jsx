import { useState, useMemo } from 'react';
import { PIZZA_SIZES, CRUST_TYPES, TOPPINGS, SIDES } from '../data/pizzaMenu.js';
import { validatePizzaOrder } from '../utils/validation.js';
import OrderSummary from './OrderSummary.jsx';
import OrderReceipt from './OrderReceipt.jsx';

export default function PizzaOrderForm({ registeredUser }) {
  const initialOrder = {
    customerName: registeredUser?.name || '',
    size: 'medium',
    crust: 'classic',
    toppings: ['mushrooms', 'corn'],
    sides: ['cola'],
    quantity: 1,
    fulfillment: 'delivery',
    address: '',
  };

  const [order, setOrder] = useState(initialOrder);
  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const sizeObj = PIZZA_SIZES.find((s) => s.id === order.size) || PIZZA_SIZES[1];
  const crustObj = CRUST_TYPES.find((c) => c.id === order.crust) || CRUST_TYPES[0];
  const selectedToppings = TOPPINGS.filter((t) => order.toppings.includes(t.id));
  const selectedSides = SIDES.filter((s) => order.sides.includes(s.id));

  const pricing = useMemo(() => {
    const toppingsTotal = selectedToppings.reduce((sum, t) => sum + t.price, 0);
    const sidesTotal = selectedSides.reduce((sum, s) => sum + s.price, 0);
    const pizzaUnit = sizeObj.price + crustObj.price + toppingsTotal;
    const subtotal = pizzaUnit * order.quantity + sidesTotal;
    const deliveryFee = order.fulfillment === 'delivery' ? 40 : 0;
    const tax = Math.round((subtotal + deliveryFee) * 0.05);
    return {
      toppingsTotal,
      sidesTotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax,
    };
  }, [sizeObj, crustObj, selectedToppings, selectedSides, order.quantity, order.fulfillment]);

  const toggleItem = (field, id) => {
    setOrder((prev) => ({
      ...prev,
      [field]: prev[field].includes(id)
        ? prev[field].filter((item) => item !== id)
        : [...prev[field], id],
    }));
  };

  const handleReset = () => {
    setOrder({
      customerName: registeredUser?.name || '',
      size: 'medium',
      crust: 'classic',
      toppings: [],
      sides: [],
      quantity: 1,
      fulfillment: 'delivery',
      address: '',
    });
    setErrors({});
    setShowPreview(false);
    setReceipt(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validatePizzaOrder(order);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const generated = {
      orderId: `MP-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: order.customerName.trim(),
      size: sizeObj.label,
      crust: crustObj.label,
      toppings: selectedToppings.map((t) => t.label),
      sides: selectedSides.map((s) => s.label),
      quantity: order.quantity,
      fulfillment: order.fulfillment === 'delivery' ? 'Home Delivery' : 'Store Pickup',
      address: order.fulfillment === 'delivery' ? order.address.trim() : '',
      total: pricing.total,
      placedAt: new Date().toLocaleString(),
    };

    try {
      localStorage.setItem('marios_last_order', JSON.stringify(generated));
    } catch {}
    setReceipt(generated);
  };

  if (receipt) {
    return <OrderReceipt receipt={receipt} onNewOrder={handleReset} />;
  }

  return (
    <section className="pizza-layout" aria-label="Mario's Pizza Ordering System">
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <div className="card-header">
          <span className="badge">Part 2 • Mario&apos;s Pizza Online Ordering</span>
          <h2>Customize Your Pizza</h2>
          <p>Real-time pricing updates as you pick sizes, crusts, toppings, and sides.</p>
        </div>

        <div className="two-col">
          <div className="field">
            <label htmlFor="pizza-name">Customer Name</label>
            <input
              id="pizza-name"
              type="text"
              value={order.customerName}
              onChange={(e) => setOrder({ ...order, customerName: e.target.value })}
              placeholder="Your name"
            />
            {errors.customerName && <span className="err">{errors.customerName}</span>}
          </div>

          <div className="field">
            <span className="label-text">Quantity</span>
            <div className="qty-control">
              <button
                type="button"
                onClick={() => setOrder((o) => ({ ...o, quantity: Math.max(1, o.quantity - 1) }))}
              >
                −
              </button>
              <strong>{order.quantity}</strong>
              <button
                type="button"
                onClick={() => setOrder((o) => ({ ...o, quantity: Math.min(20, o.quantity + 1) }))}
              >
                +
              </button>
            </div>
            {errors.quantity && <span className="err">{errors.quantity}</span>}
          </div>
        </div>

        <div className="field">
          <span className="label-text">Choose Size</span>
          <div className="option-grid three">
            {PIZZA_SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`option-card ${order.size === s.id ? 'selected' : ''}`}
                onClick={() => setOrder({ ...order, size: s.id })}
              >
                <strong>{s.label}</strong>
                <span>₹{s.price}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="pizza-crust">Select Crust Type</label>
          <select
            id="pizza-crust"
            value={order.crust}
            onChange={(e) => setOrder({ ...order, crust: e.target.value })}
          >
            {CRUST_TYPES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label} {c.price > 0 ? `(+₹${c.price})` : '(Included)'}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <span className="label-text">Toppings (Select multiple)</span>
          <div className="chip-grid">
            {TOPPINGS.map((t) => {
              const active = order.toppings.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`pick-chip ${active ? 'selected' : ''}`}
                  onClick={() => toggleItem('toppings', t.id)}
                >
                  {active ? '✓ ' : '+ '}
                  {t.label} (₹{t.price})
                </button>
              );
            })}
          </div>
        </div>

        <div className="field">
          <span className="label-text">Sides &amp; Drinks</span>
          <div className="chip-grid">
            {SIDES.map((s) => {
              const active = order.sides.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  className={`pick-chip ${active ? 'selected' : ''}`}
                  onClick={() => toggleItem('sides', s.id)}
                >
                  {active ? '✓ ' : '+ '}
                  {s.label} (₹{s.price})
                </button>
              );
            })}
          </div>
        </div>

        <div className="field">
          <span className="label-text">Fulfillment Method</span>
          <div className="radio-row">
            <label className="radio-pill">
              <input
                type="radio"
                name="fulfillment"
                value="delivery"
                checked={order.fulfillment === 'delivery'}
                onChange={() => setOrder({ ...order, fulfillment: 'delivery' })}
              />
              <span>Home Delivery (+₹40)</span>
            </label>
            <label className="radio-pill">
              <input
                type="radio"
                name="fulfillment"
                value="pickup"
                checked={order.fulfillment === 'pickup'}
                onChange={() => setOrder({ ...order, fulfillment: 'pickup' })}
              />
              <span>Store Pickup (Free)</span>
            </label>
          </div>
        </div>

        {/* Conditional UI field shown only when Delivery is selected */}
        {order.fulfillment === 'delivery' && (
          <div className="field">
            <label htmlFor="delivery-address">Delivery Address</label>
            <textarea
              id="delivery-address"
              rows="2"
              value={order.address}
              onChange={(e) => setOrder({ ...order, address: e.target.value })}
              placeholder="House/Flat no., street, landmark, city..."
            />
            {errors.address && <span className="err">{errors.address}</span>}
          </div>
        )}

        <div className="actions-row">
          <button type="submit" className="btn btn-primary">
            Place Order • ₹{pricing.total}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setShowPreview((p) => !p)}
          >
            {showPreview ? 'Hide Preview' : 'Preview Order'}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Clear
          </button>
        </div>
      </form>

      <OrderSummary
        sizeObj={sizeObj}
        crustObj={crustObj}
        selectedToppings={selectedToppings}
        selectedSides={selectedSides}
        quantity={order.quantity}
        fulfillment={order.fulfillment}
        pricing={pricing}
        showPreview={showPreview}
      />
    </section>
  );
}
