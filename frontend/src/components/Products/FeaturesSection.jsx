import { HiOutlineGlobeAlt, HiOutlineArrowPath, HiOutlineLockClosed } from "react-icons/hi2";

const features = [
  {
    icon: <HiOutlineGlobeAlt className="h-5 w-5" aria-hidden="true" />,
    title: "Free worldwide shipping",
    text: "On every order over $100, wherever you are.",
  },
  {
    icon: <HiOutlineArrowPath className="h-5 w-5" aria-hidden="true" />,
    title: "45-day returns",
    text: "Changed your mind? Send it back for a full refund.",
  },
  {
    icon: <HiOutlineLockClosed className="h-5 w-5" aria-hidden="true" />,
    title: "Secure checkout",
    text: "Payments are processed safely through PayPal.",
  },
];

const FeaturesSection = () => (
  <section className="container mx-auto px-4 pb-20 pt-4 md:px-6" aria-label="Why shop with us">
    <ul className="grid gap-8 border-t border-line pt-10 md:grid-cols-3 md:gap-10">
      {features.map(({ icon, title, text }) => (
        <li key={title} className="flex gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist">
            {icon}
          </span>
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-slate">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default FeaturesSection;
