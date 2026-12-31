import { FaWhatsapp, FaFacebookF, FaTelegramPlane } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

/** Share links for an article. Plain links — no scripts, no trackers. */
export default function ShareBar({ url, title }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const targets = [
    { name: "WhatsApp", href: `https://api.whatsapp.com/send?text=${t}%20${u}`, Icon: FaWhatsapp, color: "hover:bg-[#25D366]" },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, Icon: FaFacebookF, color: "hover:bg-[#1877F2]" },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: FaXTwitter, color: "hover:bg-black" },
    { name: "Telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, Icon: FaTelegramPlane, color: "hover:bg-[#229ED9]" },
  ];

  return (
    <ul className="flex items-center gap-2" aria-label="खबर शेयर करें">
      {targets.map(({ name, href, Icon, color }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label={`${name} पर शेयर करें`}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-ink-soft transition-colors hover:text-white ${color}`}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
