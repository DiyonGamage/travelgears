"use client";

import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  categories,
  products,
  searchSuggestions,
  type Activity,
} from "@/lib/data";
import { asset } from "@/lib/assets";

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const needle = query.trim().toLowerCase();

  const productHits = useMemo(() => {
    if (!needle) return products.slice(0, 3);
    return products.filter((product) =>
      [product.name, product.subtitle, product.label, ...product.category]
        .join(" ")
        .toLowerCase()
        .includes(needle),
    );
  }, [needle]);

  const categoryHits = useMemo(() => {
    if (!needle) return categories.slice(0, 3);
    return categories.filter((category) =>
      [category.title, category.line, category.activity].join(" ").toLowerCase().includes(needle),
    );
  }, [needle]);

  const browseTo = (target: string, activity?: Activity) => {
    onClose();
    if (activity) {
      window.dispatchEvent(
        new CustomEvent("tg:filter", { detail: { value: activity } }),
      );
    }
    if (target.startsWith("#")) {
      window.setTimeout(() => {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  };

  const hasResults = productHits.length > 0 || categoryHits.length > 0;

  return (
    <div
      className={`search-overlay${open ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search Travelgears"
      aria-hidden={!open}
    >
      <div className="search-overlay__bar">
        <span className="search-overlay__label">Search Travelgears</span>
        <button type="button" className="round-btn" onClick={onClose} aria-label="Close search">
          <X size={20} strokeWidth={1.7} />
        </button>
      </div>

      <div className="search-overlay__body">
        <div className="search-field">
          <Search size={26} strokeWidth={1.3} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tents, trails, rain shells…"
            aria-label="Search gear and escapes"
            autoComplete="off"
          />
          <span className="search-field__hint">esc</span>
        </div>

        {!needle && (
          <div className="search-popular">
            <span>Popular right now</span>
            <div>
              {searchSuggestions.map((item) => (
                <button type="button" key={item} onClick={() => setQuery(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {hasResults ? (
          <div className="search-results">
            <div className="search-results__col">
              <span className="eyebrow">Gear · {productHits.length}</span>
              {productHits.slice(0, 4).map((product) => (
                <button
                  type="button"
                  className="search-result"
                  key={product.id}
                  onClick={() => browseTo("#gear", product.label)}
                >
                  <span className="search-result__media">
                    <Image
                      src={asset(product.image)}
                      alt=""
                      fill
                      sizes="64px"
                      style={{ objectPosition: product.position ?? "center" }}
                    />
                  </span>
                  <span className="search-result__text">
                    <strong>{product.name}</strong>
                    <small>{product.subtitle}</small>
                  </span>
                  <span className="search-result__price">LKR {product.price}/day</span>
                  <ArrowUpRight size={15} />
                </button>
              ))}
              {productHits.length === 0 && (
                <p className="search-empty">No gear matches “{query}”. Try tents or packs.</p>
              )}
            </div>

            <div className="search-results__col">
              <span className="eyebrow">Explore · {categoryHits.length}</span>
              {categoryHits.slice(0, 4).map((category) => (
                <button
                  type="button"
                  className="search-result"
                  key={category.id}
                  onClick={() => browseTo("#categories", category.activity)}
                >
                  <span className="search-result__media search-result__media--wide">
                    <Image src={asset(category.image)} alt="" fill sizes="64px" />
                  </span>
                  <span className="search-result__text">
                    <strong>{category.title}</strong>
                    <small>{category.line}</small>
                  </span>
                  <ArrowUpRight size={15} />
                </button>
              ))}
              {categoryHits.length === 0 && (
                <p className="search-empty">
                  No collection matches. Ask us on WhatsApp and we will find it.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="search-no-results">
            <p>Nothing under “{query}” yet.</p>
            <a href="https://wa.me/94762750030" className="text-link">
              Ask a guide on WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
        )}

        <div className="search-overlay__foot">
          <span>Try “tent”, “waterfall”, “Hawagala” or “shell”.</span>
          <span>Travelgears · Kahawatta</span>
        </div>
      </div>
    </div>
  );
}
