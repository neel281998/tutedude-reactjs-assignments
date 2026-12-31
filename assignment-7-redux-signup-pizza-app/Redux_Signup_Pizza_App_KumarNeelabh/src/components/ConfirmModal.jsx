import { useDispatch, useSelector } from 'react-redux';
import { selectUI, closeModal, addToast } from '../store/slices/uiSlice.js';
import { clearCart } from '../store/slices/cartSlice.js';

export default function ConfirmModal() {
  const dispatch = useDispatch();
  const { modal } = useSelector(selectUI);

  if (!modal) return null;

  const handleConfirm = () => {
    if (modal.action === 'CLEAR_CART') {
      dispatch(clearCart());
      dispatch(addToast({ message: 'Cart cleared.', type: 'info' }));
    }
    dispatch(closeModal());
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <h3>{modal.title}</h3>
        <p>{modal.body}</p>
        <div className="actions-row right">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => dispatch(closeModal())}
          >
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={handleConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
