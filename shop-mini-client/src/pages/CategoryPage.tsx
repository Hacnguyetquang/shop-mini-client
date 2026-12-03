import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Breadcrumb from "../components/Breadcrumb";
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
      <Breadcrumb items={[{ label: "Danh mục" }, { label: name || "" }]} />
      {products.length > 0 ? (
        <ProductList title={`Danh mục: ${name}`} items={products} />
      ) : (
        <p className="status">Không có sản phẩm nào trong danh mục "{name}".</p>
      )}
    </div>
  );
}