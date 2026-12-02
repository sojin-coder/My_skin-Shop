import React, { useState, useEffect, useRef, useCallback } from "react";
import { Star, X, ShoppingCart, Check } from "lucide-react";

/* ------------------------------------------------------------------
   Product copy
   Priority: product's own fields (description, benefits, tags)
   -> exact product match below -> product-type match -> generic copy
------------------------------------------------------------------- */
const PRODUCT_COPY = [
  {
    match: /anua.*peach|peach.*serum/i,
    description:
      "A lightweight 70% peach extract and niacinamide serum that brightens dull skin, smooths uneven tone and leaves a fresh, dewy finish.",
    benefits: [
      "70% peach extract with niacinamide",
      "Brightens dullness and uneven tone",
      "Light, non-sticky, layers under moisturizer",
    ],
    tags: ["Brightening", "Hydrating"],
  },
  {
    match: /aestura.*atobarrier|atobarrier/i,
    description:
      "A rich barrier cream with ceramides that locks in moisture and calms dry, sensitive skin. Wear it day and night.",
    benefits: [
      "Ceramide-rich barrier repair",
      "Soothes dry, tight, sensitive skin",
      "Comfortable for 24-hour moisture",
    ],
    tags: ["Barrier Care", "Sensitive Skin"],
  },
  {
    match: /serum|ampoule|essence/i,
    description:
      "A concentrated formula that absorbs quickly and targets your skin concerns for a healthy-looking glow.",
    benefits: [
      "Fast-absorbing texture",
      "Targets key skin concerns",
      "Use after cleansing",
    ],
    tags: ["Glow Skin"],
  },
  {
    match: /cream|moisturi[sz]er|lotion|balm/i,
    description:
      "A comforting moisturizer that seals in hydration and keeps skin soft, smooth and balanced all day.",
    benefits: [
      "Long-lasting hydration",
      "Softens and smooths skin",
      "Use as the last step of your routine",
    ],
    tags: ["Moisturizing"],
  },
  {
    match: /cleanser|foam|wash|oil/i,
    description:
      "A gentle cleanser that lifts away dirt, oil and makeup without leaving skin tight or dry.",
    benefits: [
      "Removes dirt and excess oil",
      "Gentle on the skin barrier",
      "Use morning and night",
    ],
    tags: ["Gentle", "Daily Use"],
  },
  {
    match: /toner|mist|pad/i,
    description:
      "A refreshing toner that preps skin after cleansing so your next steps absorb better.",
    benefits: [
      "Balances and hydrates",
      "Preps skin for serum and cream",
      "Apply with hands or a cotton pad",
    ],
    tags: ["Hydrating"],
  },
  {
    match: /sun|spf/i,
    description:
      "A lightweight sunscreen that protects against UV rays without a heavy or white finish.",
    benefits: [
      "Broad-spectrum protection",
      "Lightweight, no white cast",
      "Apply as the last skincare step",
    ],
    tags: ["SPF", "Daily Use"],
  },
  {
    match: /mask/i,
    description:
      "An intensive mask that delivers a boost of hydration and leaves skin looking rested and fresh.",
    benefits: [
      "Instant moisture boost",
      "Leaves skin soft and plump",
      "Use 1–2 times a week",
    ],
    tags: ["Treatment"],
  },
];

const GENERIC_COPY = {
  description:
    "A skincare essential made to fit easily into your daily routine and keep skin looking healthy.",
  benefits: ["Easy to use daily", "Gentle on skin", "Suitable for most skin types"],
  tags: [],
};

const getCopy = (product) => {
  const name = `${product.title || ""} ${product.name || ""} ${product.category || ""}`;
  const found = PRODUCT_COPY.find((c) => c.match.test(name)) || GENERIC_COPY;
  return {
    description: product.description || found.description,
    benefits: product.benefits?.length ? product.benefits : found.benefits,
    tags: product.tags?.length ? product.tags : found.tags,
  };
};

const TYPE_LABELS = [
  [/serum|ampoule|essence/i, "Serum"],
  [/cream|moisturi[sz]er|lotion|balm/i, "Cream"],
  [/cleanser|foam|wash|oil/i, "Cleanser"],
  [/toner|mist|pad/i, "Toner"],
  [/sun|spf/i, "Sunscreen"],
  [/mask/i, "Mask"],
];

const getTypeLabel = (product) => {
  if (product.type) return product.type;
  const name = `${product.title || ""} ${product.name || ""}`;
  const hit = TYPE_LABELS.find(([re]) => re.test(name));
  return hit ? hit[1] : product.category;
};

const ANIM_MS = 220;

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const [quantity] = useState(1);
  const [visible, setVisible] = useState(false); // drives enter/exit animation
  const closeTimer = useRef(null);

  // Enter animation: mount hidden, then show on next frame
  useEffect(() => {
    if (!isOpen) {
      setVisible(false);
      return;
    }
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, [isOpen]);

  // Exit animation: play it, then tell the parent to unmount
  const handleClose = useCallback(
    (afterClose) => {
      if (closeTimer.current) return; // already closing
      setVisible(false);
      closeTimer.current = setTimeout(() => {
        closeTimer.current = null;
        onClose();
        if (typeof afterClose === "function") afterClose();
      }, ANIM_MS);
    },
    [onClose]
  );

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && handleClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, handleClose]);

  if (!isOpen || !product) return null;

  const title = product.title || product.name;
  const copy = getCopy(product);
  const ratingValue =
    typeof product.rating === "number" ? product.rating : 4.8;
  const reviews = product.reviews ?? 90;
  const typeLabel = getTypeLabel(product);

  const handleAddToCart = () => {
    onAddToCart({ ...product, quantity });
    handleClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity duration-200 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={() => handleClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-[28px] shadow-2xl w-full max-w-[720px] max-h-[90vh] overflow-y-auto md:overflow-hidden relative flex flex-col md:flex-row transition-all duration-200 ease-out ${visible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"}`}
      >
        {/* Close button */}
        <button
          onClick={() => handleClose()}
          aria-label="Close modal"
          className="group absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white hover:bg-gray-50 text-slate-500 flex items-center justify-center transition-all duration-200 shadow-md hover:shadow-lg active:scale-90"
        >
          <X className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" />
        </button>

        {/* Left: image with soft lavender-to-pink gradient */}
        <div className="md:w-1/2 relative flex items-center justify-center p-6 min-h-[260px] bg-gradient-to-br from-[#efe6ff] via-[#f8f4ff] to-[#fdf0f6]">
          {typeLabel && (
            <span className="absolute top-4 left-4 bg-white text-[#6b21a8] text-[11px] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full shadow-md">
              {typeLabel}
            </span>
          )}
          <img
            src={product.image}
            alt={title}
            className="max-h-[280px] w-auto max-w-full object-contain shadow-[0_18px_40px_-12px_rgba(107,33,168,0.35)]"
          />
        </div>

        {/* Right: details */}
        <div className="md:w-1/2 p-6 pt-8 flex flex-col">
          {/* Eyebrow */}
          {product.isNew && (
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#ec3fa0] mb-1.5">
              New Arrival
            </span>
          )}

          {/* Title */}
          <h2 className="text-[22px] font-extrabold text-slate-900 leading-tight pr-8 mb-2.5">
            {title}
          </h2>

          {/* Rating pill */}
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 text-xs font-bold px-2.5 py-0.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              {ratingValue.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400 font-semibold">
              {reviews} reviews
            </span>
          </div>

          {/* Price */}
          <div className="text-[28px] font-extrabold text-[#6b21a8] mb-3">
            {typeof product.price === "number"
              ? `$${product.price.toFixed(2)}`
              : product.price}
          </div>

          {/* About */}
          <div className="border-t border-gray-100 pt-3 mb-2.5">
            <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-1.5">
              About this product
            </h4>
            <p className="text-slate-500 text-[13px] leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Benefits */}
          <ul className="space-y-2 mb-3">
            {copy.benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2.5 text-[13px] text-slate-600"
              >
                <span className="w-5 h-5 shrink-0 rounded-full bg-[#f1e6ff] flex items-center justify-center">
                  <Check className="w-3 h-3 text-[#6b21a8]" strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>

          {/* Tags */}
          {copy.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {copy.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-gray-100 text-slate-600 px-3 py-1 rounded-full font-semibold"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className="mt-auto w-full bg-gradient-to-r from-[#6b21a8] to-[#86368a] hover:brightness-110 text-white py-3 px-6 rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-200 text-sm active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;


