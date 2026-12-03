import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

export default function CategoryPage() {
  const { name } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((data) => {
        const filtered = data.filter((p) => p.category === name && p.stock > 0);
        setProducts(filtered);
      })
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <p className="container status">Đang tải danh mục...</p>;

  return (
    <div className="container">
      <div style={{ marginBottom: "16px" }}>
        <Link to="/">← Quay lại trang chủ</Link>
      </div>
      {products.length > 0 ? (
        <ProductList title={`Danh mục: ${name}`} items={products} />
      ) : (
        <p className="status">Không có sản phẩm nào trong danh mục "{name}".</p>
      )}
    </div>
  );
}