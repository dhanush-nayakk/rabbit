import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { FaInstagram } from "react-icons/fa";
import { FaMeta, FaXTwitter } from "react-icons/fa6";

const shopLinks = [
  { label: "Men's top wear", to: "/collections/all?gender=Men&category=Top Wear" },
  { label: "Women's top wear", to: "/collections/all?gender=Women&category=Top Wear" },
  { label: "Men's bottom wear", to: "/collections/all?gender=Men&category=Bottom Wear" },
  { label: "Women's bottom wear", to: "/collections/all?gender=Women&category=Bottom Wear" },
];

const supportLinks = ["Contact us", "About us", "FAQs", "Shipping and returns"];

const socials = [
  { href: "https://www.facebook.com", label: "Facebook", icon: <FaMeta className="h-4 w-4" /> },
  { href: "https://www.instagram.com", label: "Instagram", icon: <FaInstagram className="h-4 w-4" /> },
  { href: "https://www.x.com", label: "X", icon: <FaXTwitter className="h-4 w-4" /> },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/subscribe`, { email });
      toast.success("You're subscribed to the Rabbit newsletter.");
      setEmail("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Subscription failed. Try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const linkClass = "text-white/70 transition-colors hover:text-white";

  return (
    <footer className="bg-harbor text-white">
      <div className="container mx-auto px-4 pb-10 pt-16 md:px-6 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-3xl leading-tight md:text-4xl">
              Get 10% off your first order.
            </p>
            <p className="mt-3 max-w-sm text-white/70">
              New arrivals, restocks and member offers. One email a week at most.
            </p>
            <form onSubmit={handleSubscribe} className="mt-6 flex max-w-md gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-w-0 flex-1 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-[15px] text-white placeholder:text-white/50 transition-colors focus:border-white focus:outline-none"
              />
              <button type="submit" disabled={submitting} className="btn-light shrink-0">
                {submitting ? "Subscribing…" : "Subscribe"}
              </button>
            </form>
          </div>

          <nav aria-label="Shop" className="lg:col-span-3 lg:col-start-7">
            <h3 className="font-semibold">Shop</h3>
            <ul className="mt-4 space-y-3">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support" className="lg:col-span-2">
            <h3 className="font-semibold">Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((label) => (
                <li key={label}>
                  <Link to="#" className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h3 className="font-semibold">Contact</h3>
            <a href="tel:0123456789" className={`tabular mt-4 block ${linkClass}`}>
              0123-456-789
            </a>
            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Rabbit on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-display mt-16 select-none text-[clamp(4rem,22vw,18rem)] leading-[0.8] text-white/[0.07]"
        >
          Rabbit
        </p>
        <div className="mt-6 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/60 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Rabbit. Made by Dhanush.</p>
          <p>Prices shown in USD.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
