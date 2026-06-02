import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const features = [
  {
    icon: "⚡",
    title: "Fast Shipping",
    desc: "Same-day dispatch on all orders placed before 3pm.",
  },
  {
    icon: "🛡️",
    title: "2-Year Warranty",
    desc: "Every product comes with our extended warranty.",
  },
  {
    icon: "↩️",
    title: "Easy Returns",
    desc: "30-day hassle-free returns, no questions asked.",
  },
  {
    icon: "💬",
    title: "Expert Support",
    desc: "Real humans available 7 days a week to help.",
  },
];

const HomePage = () => {
  return (
    <main>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>New arrivals every week</span>
          <h1 className={styles.heroTitle}>
            The best tech,
            <br />
            <span>without the noise.</span>
          </h1>
          <p className={styles.heroSub}>
            Carefully curated gadgets and peripherals for people who care about
            quality.
          </p>
          <div className={styles.heroActions}>
            <Link to="/products" className={styles.btnPrimary}>
              Browse Products
            </Link>
            <Link to="/signup" className={styles.btnSecondary}>
              Create Account
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.blob} />
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80"
            alt="Tech products"
            className={styles.heroImg}
          />
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why TechStore?</h2>
          <div className={styles.featureGrid}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.container}>
          <h2>Ready to upgrade your setup?</h2>
          <p>Join thousands of happy customers who trust TechStore.</p>
          <Link to="/signup" className={styles.btnPrimary}>
            Get Started — It's Free
          </Link>
        </div>
      </section>
    </main>
  );
};
export default HomePage;
