"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  productFilters,
  products,
  wa,
  type Activity,
} from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { asset } from "@/lib/assets";
import Reveal from "@/components/Reveal";

type Filter = Activity | "All";

const money = new Intl.NumberFormat("en-LK");

export default function ProductGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const { addItem, lines } = useCart();

  useEffect(() => {
    const onFilter = (event: Event) => {
      const detail = (event as CustomEvent<{ value: Filter }>).detail;
      if (!detail?.value) return;
      setFilter(detail.value);
    };
    window.addEventListener("tg:filter", onFilter);
    return () => window.removeEventListener("tg:filter", onFilter);
  }, []);

  const visible = useMemo(
    () =>
      filter === "All"
        ? products
        : products.filter((product) => product.category.includes(filter)),
    [filter],
  );

  const qtyFor = (id: string) => lines.find((line) => line.product.id === id)?.qty ?? 0;

  return (
    <section className="products section" id="gear" aria-labelledby="gear-title">
      <div className="container">
        <div className="products-head">
          <Reveal>
            <span className="eyebrow eyebrow--dot">The kit shelf · Kahawatta</span>
            <h2 className="section-title" id="gear-title">
              Pack the
              <span className="section-title__accent">feeling.</span>
            </h2>
          </Reveal>
          <Reveal className="products-head__side" delay={90}>
            <p>
              Rent what you need for the weekend, or buy the piece you&apos;ll keep for
              years. Every item below has been used, washed and checked by our guides.
            </p>
            <span className="products-head__note">
              LKR per day · Pickup Kahawatta or island-wide delivery
            </span>
          </Reveal>
        </div>

        <Reveal className="product-toolbar" delay={60} y={14}>
          <div className="filter-chips" role="tablist" aria-label="Filter gear by activity">
            {productFilters.map((item) => (
              <button
                type="button"
                key={item.value}
                role="tab"
                aria-selected={filter === item.value}
                className={filter === item.value ? "is-active" : ""}
                onClick={() => setFilter(item.value)}
              >
                {item.label}
                <span>
                  {item.value === "All"
                    ? products.length
                    : products.filter((product) => product.category.includes(item.value as Activity)).length}
                </span>
              </button>
            ))}
          </div>
          <span className="product-count" aria-live="polite">
            {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          </span>
        </Reveal>

        <div className="product-grid" key={filter}>
          {visible.map((product, index) => {
            const qty = qtyFor(product.id);
            return (
              <article
                className="product-card"
                key={product.id}
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <div className="product-card__media">
                  <Image
                    src={asset(product.image)}
                    alt={product.name}
                    fill
                    sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 31vw"
                    style={{ objectPosition: product.position ?? "center" }}
                  />
                  {product.badge && <span className="product-card__badge">{product.badge}</span>}
                  <span className="product-card__rent">Rental</span>
                  <button
                    type="button"
                    className={`product-card__add${qty > 0 ? " is-in-kit" : ""}`}
                    onClick={() => addItem(product)}
                    aria-label={`Add ${product.name} to your kit`}
                  >
                    {qty > 0 ? (
                      <>
                        <Check size={14} strokeWidth={2.2} />
                        In kit · {qty}
                      </>
                    ) : (
                      <>
                        <Plus size={14} strokeWidth={2.2} />
                        Add
                      </>
                    )}
                  </button>
                </div>
                <div className="product-card__info">
                  <div className="product-card__meta">
                    <span>{product.label}</span>
                    <span>{product.subtitle}</span>
                  </div>
                  <h3>{product.name}</h3>
                  <div className="product-card__price">
                    <strong>
                      <small>LKR</small> {money.format(product.price)}
                    </strong>
                    <span>/ day</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="product-foot" delay={80}>
          <p>
            Planning a big group, a week-long trip or a full camp? We&apos;ll build the
            list, check the weather and pack it for you.
          </p>
          <a
            className="btn btn--outline"
            href={wa("Hi Travelgears! I'd like help building a gear kit for my trip.")}
            target="_blank"
            rel="noreferrer"
          >
            Build a kit on WhatsApp <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
