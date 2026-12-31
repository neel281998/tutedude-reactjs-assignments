import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectUI, removeToast } from '../store/slices/uiSlice.js';

export default function ToastContainer() {
  const dispatch = useDispatch();
  const { toasts } = useSelector(selectUI);

  useEffect(() => {
    if (toasts.length === 0) return undefined;
    const latest = toasts[toasts.length - 1];
    const timer = setTimeout(() => {
      dispatch(removeToast(latest.id));
    }, 2800);
    return () => clearTimeout(timer);
  }, [toasts, dispatch]);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => dispatch(removeToast(toast.id))}
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
