import { useNavigate } from "react-router-dom";

export const FabricGuide = ({ product }) => {
  const navigate = useNavigate();

  if (!product?.comparison) return null;

  const headers = Object.keys(product.comparison[0]);

  const getDotColor = (header, value) => {
    const v = value.toLowerCase();
    const h = header.toLowerCase();

    if (h === "lightcontrol") {
      if (v === "low") return "bg-green-500";
      if (v === "medium") return "bg-amber-400";
      if (v === "total") return "bg-red-400";
      return "bg-amber-400";
    }

    if (h === "easycare") {
      if (v.includes("easy")) return "bg-green-500";
      if (v.includes("moderate")) return "bg-amber-400";
      if (
        v.includes("dry clean") ||
        v.includes("specialist") ||
        v.includes("professional")
      )
        return "bg-red-400";
      return "bg-amber-400";
    }

    return "bg-amber-400";
  };

  const isDotColumn = (header) =>
    ["lightcontrol", "easycare", "maintenance"].includes(header.toLowerCase());

  const renderValue = (header, value) => {
    if (typeof value !== "string") return value;

    // N/A — render as plain dash
    if (value === "N/A") return <span className="fg-na">—</span>;

    // Star ratings → horizontal bars
    if (value.includes("★")) {
      const filled = (value.match(/★/g) || []).length;
      return (
        <div className="fg-bars">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`fg-bar ${i < filled ? "fg-bar-active" : ""}`}
            />
          ))}
        </div>
      );
    }

    // Dot + text columns
    if (isDotColumn(header)) {
      return (
        <span className="fg-dot-cell">
          <span className={`fg-dot ${getDotColor(header, value)}`} />
          {value}
        </span>
      );
    }

    return value;
  };

  const formatHeader = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (s) => s.toUpperCase())
      .trim();

  return (
    <section className="fg-section">
      <div className="fg-container">
        <div className="fg-heading">
          <p className="section-eyebrow">FABRIC GUIDE</p>
          <h2 className="section-title">Choose the right {product.title}</h2>
          <p className="fg-subtitle">
            Not sure which option suits your room? Here's a quick reference to
            help you decide.
          </p>
        </div>

        <div className="fg-table">
          <div className="fg-header-row">
            {headers.map((h) => (
              <div key={h} className="fg-th">
                {formatHeader(h)}
              </div>
            ))}
          </div>

          {product.comparison.map((item, i) => (
            <div key={i} className="fg-row">
              {headers.map((h) => (
                <div key={h} className="fg-td">
                  {renderValue(h, item[h])}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="fg-cta">
        <button
          className="fg-btn"
          onClick={() => navigate("/book?category=general")}
        >
          Book a Free Consultation
        </button>
      </div>
    </section>
  );
};
