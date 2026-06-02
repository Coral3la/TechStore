import { useEffect, useState } from "react";
import type { Product } from "../../types";
import styles from "./Products.module.css";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error();
        const data: Product[] = await res.json();
        setProducts(data);
      } catch {
        setError("Could not load products. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.pageHeader}>
          <h1 className={styles.title}>Our Products</h1>
          <p className={styles.subtitle}>
            Hand-picked tech essentials for your home and office.
          </p>
        </header>

        {loading ? (
          <div className={styles.stateBox}>
            <div className={styles.spinner} />
            <p>Loading products…</p>
          </div>
        ) : error ? (
          <div className={styles.errorBox}>
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

const ProductCard = ({ product }: { product: Product }) => (
  <article className={styles.card}>
    <div className={styles.imgWrapper}>
      <img src={product.image} alt={product.name} />
      <span className={styles.category}>{product.category}</span>
    </div>
    <div className={styles.cardBody}>
      <h2 className={styles.productName}>{product.name}</h2>
      <p className={styles.productDesc}>{product.description}</p>
      <div className={styles.cardFooter}>
        <span className={styles.price}>${product.price.toFixed(2)}</span>
        <button className={styles.addBtn}>Add to Cart</button>
      </div>
    </div>
  </article>
);

export default ProductsPage;