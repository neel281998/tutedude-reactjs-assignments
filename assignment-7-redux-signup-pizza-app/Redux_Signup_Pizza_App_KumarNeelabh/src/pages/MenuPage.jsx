import { useDispatch, useSelector } from 'react-redux';
import { SIZES, CRUSTS, TOPPINGS, SIDES } from '../data/catalog.js';
import {
  selectPizza,
  selectPizzaPreviewPrice,
  setSize,
  setCrust,
  toggleTopping,
  toggleSide,
  setQuantity,
  resetPizza,
} from '../store/slices/pizzaSlice.js';
import { addToCart } from '../store/slices/cartSlice.js';
import { addToast, setActivePage } from '../store/slices/uiSlice.js';

export default function MenuPage() {
  const dispatch = useDispatch();
  const pizza = useSelector(selectPizza);
  const preview = useSelector(selectPizzaPreviewPrice);

  const sizeObj = SIZES.find((s) => s.id === pizza.size);
  const crustObj = CRUSTS.find((c) => c.id === pizza.crust);
  const selectedToppings = TOPPINGS.filter((t) => pizza.toppings.includes(t.id));
  const selectedSides = SIDES.filter((s) => pizza.sides.includes(s.id));

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        size: sizeObj.label,
        crust: crustObj.label,
        toppings: selectedToppings.map((t) => t.label),
        sides: selectedSides.map((s) => s.label),
        quantity: pizza.quantity,
        unitPrice: preview.unitPrice,
        sidesPrice: preview.sidesPrice,
      })
    );
    dispatch(addToast({ message: `Added ${pizza.quantity}× ${sizeObj.label} pizza to cart!`, type: 'success' }));
    dispatch(resetPizza());
  };

  return (
    <section className="menu-layout">
      <div className="card">
        <div className="section-head">
          <span className="pill">pizzaSlice • Dynamic Redux Rules</span>
          <h1>Build Your Pizza</h1>
          <p>Select <strong>Large (12&quot;)</strong> to unlock exclusive gourmet Premium Toppings.</p>
        </div>

        <div className="stack-form">
          <div className="field">
            <span className="lbl">Pizza Size</span>
            <div className="grid-3">
              {SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`opt-card ${pizza.size === s.id ? 'selected' : ''}`}
                  onClick={() => dispatch(setSize(s.id))}
                >
                  <strong>{s.label}</strong>
                  <span>₹{s.price}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="lbl">Crust Type</span>
            <div className="grid-3">
              {CRUSTS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`opt-card ${pizza.crust === c.id ? 'selected' : ''}`}
                  onClick={() => dispatch(setCrust(c.id))}
                >
                  <strong>{c.label}</strong>
                  <span>{c.price > 0 ? `+₹${c.price}` : 'Free'}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="lbl-row">
              <span className="lbl">Toppings</span>
              <span className={`unlock-pill ${preview.premiumUnlocked ? 'unlocked' : ''}`}>
                {preview.premiumUnlocked ? 'Premium Toppings Unlocked!' : 'Choose Large to unlock Premium'}
              </span>
            </div>
            <div className="chip-grid">
              {TOPPINGS.map((t) => {
                const locked = t.premium && !preview.premiumUnlocked;
                const active = pizza.toppings.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={locked}
                    className={`chip-btn ${active ? 'selected' : ''} ${t.premium ? 'premium' : ''}`}
                    onClick={() => dispatch(toggleTopping(t.id))}
                  >
                    {locked ? '🔒 ' : active ? '✓ ' : '+ '}
                    {t.label} (₹{t.price})
                    {t.premium ? ' ★' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="lbl">Sides &amp; Drinks</span>
            <div className="chip-grid">
              {SIDES.map((s) => {
                const active = pizza.sides.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`chip-btn ${active ? 'selected' : ''}`}
                    onClick={() => dispatch(toggleSide(s.id))}
                  >
                    {active ? '✓ ' : '+ '}
                    {s.label} (₹{s.price})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="lbl">Quantity</span>
            <div className="qty-box">
              <button type="button" onClick={() => dispatch(setQuantity(pizza.quantity - 1))}>−</button>
              <strong>{pizza.quantity}</strong>
              <button type="button" onClick={() => dispatch(setQuantity(pizza.quantity + 1))}>+</button>
            </div>
          </div>

          <div className="actions-row">
            <button type="button" className="btn btn-primary" onClick={handleAddToCart}>
              Add to Cart • ₹{preview.total}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => dispatch(setActivePage('cart'))}>
              View Cart
            </button>
          </div>
        </div>
      </div>

      <aside className="card preview-card">
        <h3>Live Redux Preview</h3>
        <ul className="preview-list">
          <li><span>Size</span><strong>{sizeObj.label}</strong></li>
          <li><span>Crust</span><strong>{crustObj.label}</strong></li>
          <li><span>Toppings</span><strong>{selectedToppings.length ? selectedToppings.map((t) => t.label).join(', ') : 'None'}</strong></li>
          <li><span>Sides</span><strong>{selectedSides.length ? selectedSides.map((s) => s.label).join(', ') : 'None'}</strong></li>
          <li><span>Quantity</span><strong>{pizza.quantity}</strong></li>
        </ul>
        <div className="total-line">
          <span>Item Total</span>
          <strong>₹{preview.total}</strong>
        </div>
      </aside>
    </section>
  );
}
