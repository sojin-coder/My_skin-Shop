import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Banknote } from "lucide-react";

const aboutLinks = [
  { name: "About Us", path: "/about" },
  { name: "Contact Us", path: "/contact" },
  { name: "Shipping and Delivery", path: "/shipping-delivery" },
];

const shopLinks = [
  { name: "Skincare", path: "/product" },
  { name: "Makeup", path: "/product/make_up" },
  { name: "Fragrances", path: "/product/fragrances" },
  { name: "Haircare", path: "/product/haircare" },
  { name: "Best Sellers", path: "/best-sellers" },
];

const helpLinks = [
  { name: "FAQs", path: "/faqs" },
  { name: "Shipping and Returns", path: "/shipping-returns" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms and Conditions", path: "/terms" },
];

const payments = [
  {
    name: "Cash on delivery",
    box: "bg-white text-gray-900",
    icon: <Banknote size={15} className="text-green-600" />,
  },
  {
    // ABA Bank - deep teal blue
    name: "ABA",
    box: "bg-[#005E7B] text-white tracking-wide",
  },
  {
    // Wing Bank - lime green
    name: "Wing",
    box: "bg-[#A4CD39] text-[#1F3D0C]",
  },
  {
    // ACLEDA Bank - navy blue with gold
    name: "ACLEDA",
    box: "bg-[#0B2F6B] text-[#F5B335] tracking-wide",
  },
];

/* Social icons (inline SVG so no extra package is needed) */
const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const FacebookIcon = () => (
  <svg {...iconProps}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...iconProps}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TiktokIcon = () => (
  <svg {...iconProps}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const TelegramIcon = () => (
  <svg {...iconProps}>
    <path d="M22 2 11 13" />
    <path d="M22 2l-7 20-4-9-9-4 20-7z" />
  </svg>
);

const socials = [
  { name: "Facebook", href: "#", icon: <FacebookIcon /> },
  { name: "Instagram", href: "#", icon: <InstagramIcon /> },
  { name: "TikTok", href: "#", icon: <TiktokIcon /> },
  { name: "Telegram", href: "#", icon: <TelegramIcon /> },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [sentEmail, setSentEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    const value = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isValid) {
      setStatus("error");
      return;
    }

    // TODO: send `value` to your backend / email service here
    console.log("Subscribe:", value);

    setSentEmail(value);
    setStatus("success");
    setEmail("");
  };

  const linkClass =
    "text-purple-100/90 hover:text-white transition-colors duration-200";

  return (
    <footer className="bg-[#7D2877] text-white">
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.8fr] gap-10">
          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-5">About</h3>

            <ul className="space-y-3">
              {aboutLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Shop</h3>

            <ul className="space-y-3">
              {shopLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Help</h3>

            <ul className="space-y-3">
              {helpLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Newsletter</h3>

            <p className="text-purple-100/90 mb-5 leading-6">
              Get skincare tips, new arrivals and special offers in your inbox.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              className="flex items-center gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Email"
                className="flex-1 min-w-0 h-11 rounded-md bg-[#6a2065] border border-purple-300/40 px-4 text-white outline-none placeholder:text-purple-200/80 focus:border-white transition-colors"
              />

              <button
                type="submit"
                className="h-11 px-5 rounded-md bg-white text-black font-semibold hover:bg-purple-100 transition-colors"
              >
                Subscribe
              </button>
            </form>

            {status === "success" && (
              <p className="mt-3 text-sm text-green-200">
                ✓ Thank you! <span className="font-semibold text-white">{sentEmail}</span>{" "}
                has been subscribed.
              </p>
            )}

            {status === "error" && (
              <p className="mt-3 text-sm text-yellow-200">
                Please enter a valid email address.
              </p>
            )}

            <p className="text-xs text-purple-100/80 mt-4">
              By subscribing you agree to our{" "}
              <Link to="/privacy-policy" className="underline text-white">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Social + Payments */}
        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-5">
            {socials.map((item) => (
              <a
                key={item.name}
                href={item.href}
                aria-label={item.name}
                className="text-white hover:text-purple-200 hover:scale-125 hover:-translate-y-1 transition-all duration-150"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((item) => (
              <span
                key={item.name}
                className={`flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-bold shadow-sm ring-1 ring-white/20 hover:-translate-y-0.5 transition-transform duration-300 ${item.box}`}
              >
                {item.icon}
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-[#650062] py-5">
        <p className="text-center text-purple-100/90">
          © 2026 Beauty Cambodia. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;


