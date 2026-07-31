import { FiGlobe } from "react-icons/fi";

const columns = [
  {
    title: "Support",
    links: [
      "Help Center",
      "Get help with a safety issue",
      "AirCover",
      "Anti-discrimination",
      "Disability support",
      "Cancellation options",
    ],
  },
  {
    title: "Hosting",
    links: [
      "Airbnb your home",
      "AirCover for Hosts",
      "Hosting resources",
      "Community forum",
      "Hosting responsibly",
    ],
  },
  {
    title: "Airbnb",
    links: [
      "Newsroom",
      "New features",
      "Careers",
      "Investors",
      "Airbnb.org emergency stays",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        {columns.map((col) => (
          <div key={col.title} className="footer-col">
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p>© 2026 Airbnb Clone, Inc. · Built for demo purposes only</p>
        <div className="footer-bottom-right">
          <button className="footer-lang">
            <FiGlobe size={14} /> English (US)
          </button>
          <span>$ USD</span>
        </div>
      </div>
    </footer>
  );
}
