import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { BasketContents } from './BasketContents';
import { useCartStore } from './cartStore';

export function BasketDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const quantity = useCartStore((state) => state.totalQuantity);
  const location = useLocation();

  useEffect(() => { if (dialog.current?.open) dialog.current.close(); }, [location.key]);

  const close = () => {
    if (dialog.current?.open) dialog.current.close();
  };

  return (
    <>
      <button className="kc-nav-basket" type="button" aria-label={`Open basket (${quantity} items)`} aria-haspopup="dialog"
        ref={trigger} onClick={() => dialog.current?.showModal()}>
        <ShoppingBag size={20} aria-hidden="true" />
        <span aria-hidden="true">{quantity}</span>
      </button>
      <dialog className="kc-basket-drawer" ref={dialog} aria-labelledby="basket-heading"
        onClose={() => trigger.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="kc-basket-panel">
          <header>
            <h2 id="basket-heading">Your basket</h2>
            <button className="kc-icon-button" type="button" aria-label="Close basket" onClick={close}><X size={22} /></button>
          </header>
          <BasketContents />
        </div>
      </dialog>
    </>
  );
}
