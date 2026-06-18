import {
  FaClipboardList,
  FaPalette,
  FaCouch,
  FaComments,
  FaFileInvoiceDollar,
} from "react-icons/fa";

const values = [
  {
    id: 1,
    icon: <FaClipboardList />,
    title: "Understanding Your Space",
  },

  {
    id: 2,
    icon: <FaPalette />,
    title: "Exploring Design Ideas",
  },

  {
    id: 3,
    icon: <FaCouch />,
    title: "Curating Premium Furnishings",
  },

  {
    id: 4,
    icon: <FaComments />,
    title: "Personalized Design Consultation",
  },

  {
    id: 5,
    icon: <FaFileInvoiceDollar />,
    title: "Transparent Pricing & Execution",
  },
];

export const ValuesSection = () => {
  return (
    <section className="values-section">
      <div className="values-container">
        <p className="section-eyebrow text-center">Our philosophy</p>
        <h2 className="section-title values-title">
          Driven by our own original set of values
        </h2>
        <div className="values-divider" />
        <p className="values-description">
          At Yasica Home Decor, we believe every home should reflect elegance,
          comfort, and individuality. From thoughtfully selected furnishings to
          personalized design guidance, we create spaces that feel timeless,
          functional, and deeply personal.
        </p>
        <div className="values-grid">
          {values.map((item) => (
            <div key={item.id} className="values-card">
              <div className="values-icon">{item.icon}</div>
              <h3 className="values-card-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
