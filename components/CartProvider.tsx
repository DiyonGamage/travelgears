"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { products, site, wa, type Product } from "@/lib/data";
import { asset } from "@/lib/assets";

type CartLine = { product: Product; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "travelgears-kit-v1";
const money = new Intl.NumberFormat("en-LK");

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, number>;
        const clean: Record<string, number> = {};
        Object.entries(parsed).forEach(([id, qty]) => {
          if (products.some((p) => p.id === id) && Number.isFinite(qty) && qty > 0) {
            clean[id] = Math.min(Math.floor(qty), 20);
          }
        });
        setQuantities(clean);
      }
    } catch {
      // Ignore malformed storage.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Storage may be unavailable in private mode.
    }
  }, [quantities, hydrated]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const addItem = useCallback((product: Product) => {
    setQuantities((current) => ({
      ...current,
      [product.id]: Math.min((current[product.id] ?? 0) + 1, 20),
    }));
    setToast(product.name);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const removeItem = useCallback((id: string) => {
    setQuantities((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setQuantities((current) => {
      if (qty <= 0) {
        const next = { ...current };
        delete next[id];
        return next;
      }
      return { ...current, [id]: Math.min(Math.floor(qty), 20) };
    });
  }, []);

  const clear = useCallback(() => setQuantities({}), []);

  const lines = useMemo(
    () =>
      Object.entries(quantities)
        .map(([id, qty]) => {
          const product = products.find((item) => item.id === id);
          return product ? { product, qty } : null;
        })
        .filter((line): line is CartLine => Boolean(line)),
    [quantities],
  );

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);
  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty * line.product.price, 0),
    [lines],
  );

  const message = useMemo(() => {
    if (!lines.length) {
      return "Hi Travelgears! I'd like to check gear availability for my trip.";
    }
    const kit = lines
      .map(
        ({ product, qty }) =>
          `• ${product.name} × ${qty} — LKR ${money.format(product.price)} / day`,
      )
      .join("\n");
    return `Hi Travelgears! I'd like to reserve this kit:\n\n${kit}\n\nEstimated per-day total: LKR ${money.format(
      total,
    )}\n\nMy rental dates are: \nPickup / delivery: `;
  }, [lines, total]);

  const value: CartContextValue = {
    lines,
    count,
    total,
    isOpen,
    addItem,
    removeItem,
    setQty,
    clear,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  };

  return (
    <CartContext.Provider value={value}>
      {children}

      <div
        className={`drawer-scrim${isOpen ? " is-open" : ""}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your gear kit"
        aria-hidden={!isOpen}
      >
        <header className="cart-drawer__head">
          <div>
            <span className="eyebrow">Your kit</span>
            <h2>
              {count === 0 ? "Nothing packed yet" : `${count} ${count === 1 ? "piece" : "pieces"}`}
            </h2>
          </div>
          <button
            type="button"
            className="round-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close your kit"
          >
            <X size={18} strokeWidth={1.8} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">
              <ShoppingBag size={26} strokeWidth={1.4} />
            </span>
            <h3>Your next trip starts here.</h3>
            <p>
              Add tents, packs, shells and camp comforts. We will confirm availability and
              your dates on WhatsApp.
            </p>
            <a className="btn btn--dark" href="#gear" onClick={() => setIsOpen(false)}>
              Browse the gear
              <ArrowUpRight size={16} />
            </a>
          </div>
        ) : (
          <div className="cart-lines">
            {lines.map(({ product, qty }) => (
              <article className="cart-line" key={product.id}>
                <div className="cart-line__media">
                  <Image
                    src={asset(product.image)}
                    alt={product.name}
                    fill
                    sizes="90px"
                    style={{ objectPosition: product.position ?? "center" }}
                  />
                </div>
                <div className="cart-line__body">
                  <div className="cart-line__top">
                    <div>
                      <span className="cart-line__cat">{product.label} · rental</span>
                      <h3>{product.name}</h3>
                    </div>
                    <button
                      type="button"
                      className="cart-line__remove"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={15} strokeWidth={1.7} />
                    </button>
                  </div>
                  <div className="cart-line__bottom">
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(product.id, qty - 1)}
                        aria-label={`Decrease ${product.name} quantity`}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(product.id, qty + 1)}
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <div className="cart-line__price">
                      <strong>LKR {money.format(product.price * qty)}</strong>
                      <span>/ day</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {lines.length > 0 && (
          <footer className="cart-drawer__foot">
            <div className="cart-subtotal">
              <span>Estimated per day</span>
              <strong>LKR {money.format(total)}</strong>
            </div>
            <p className="cart-note">
              Rates are per day. We confirm availability, delivery and your dates on
              WhatsApp — no payment is taken here.
            </p>
            <a
              className="btn btn--dark btn--wide"
              href={wa(message)}
              target="_blank"
              rel="noreferrer"
            >
              Reserve on WhatsApp
              <ArrowUpRight size={17} />
            </a>
            <div className="cart-foot__row">
              <button type="button" onClick={clear} className="text-link text-link--muted">
                Clear kit
              </button>
              <a href={`tel:${site.phoneTel}`} className="text-link">
                Or call {site.phoneDisplay}
              </a>
            </div>
          </footer>
        )}
      </aside>

      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        <span className="toast__check">
          <Check size={14} strokeWidth={2.4} />
        </span>
        <span className="toast__text">
          {toast ? `${toast} added to your kit` : "Added to your kit"}
        </span>
        <button
          type="button"
          onClick={() => {
            setToast(null);
            setIsOpen(true);
          }}
        >
          View kit
        </button>
      </div>
    </CartContext.Provider>
  );
}
