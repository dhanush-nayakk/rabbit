import { FaInstagram } from "react-icons/fa";
import { FaMeta, FaXTwitter } from "react-icons/fa6";

const socials = [
  { href: "https://www.facebook.com", label: "Rabbit on Facebook", icon: <FaMeta className="h-4 w-4" /> },
  { href: "https://www.instagram.com", label: "Rabbit on Instagram", icon: <FaInstagram className="h-4 w-4" /> },
  { href: "https://www.x.com", label: "Rabbit on X", icon: <FaXTwitter className="h-4 w-4" /> },
];

const Topbar = () => (
  <div className="bg-harbor text-white">
    <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-2 text-[13px] md:px-6">
      <div className="hidden items-center gap-4 md:flex">
        {socials.map(({ href, label, icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-white/70 transition-colors hover:text-white"
          >
            {icon}
          </a>
        ))}
      </div>
      <p className="flex-1 text-center text-white/90">
        Free worldwide shipping on orders over $100
      </p>
      <a
        href="tel:+1234567890"
        className="tabular hidden text-white/70 transition-colors hover:text-white md:block"
      >
        +1 (234) 567-890
      </a>
    </div>
  </div>
);

export default Topbar;
