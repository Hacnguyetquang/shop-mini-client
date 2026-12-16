import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import Breadcrumb from "../components/Breadcrumb";
import { getErrorMessage } from "../services/api";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    const numId = Number(id);

    getProductById(numId)
      .then((current) => {
        setProduct(current);
        setError("");
        return getProducts({ categoryId: current.categoryId, limit: 4 }).then((pageData) => {
          const related = pageData.items
            .filter((p) => p.id !== current.id && p.stock > 0)
            .slice(0, 3);
          setRelatedProducts(related);
        });
      })
      .catch((err) => {
        setProduct(null);
        setError(getErrorMessage(err));
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <>
      <div className="container">
        <Breadcrumb
          items={[
            { label: product.category, to: `/category/${product.category}` },
            { label: product.name },
          ]}
        />
      </div>
      <div className="container detail">
        <img src={product.image || "https://placehold.co/400x300?text=ShopMini"} alt={product.name} />
        <div className="detail-info">
          <Link to={`/category/${product.category}`} className="product-category" style={{ color: "#2563eb", fontWeight: 500 }}>
            Danh mục: {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          {product.stock > 0 ? (
            <>
              <div className="qty-row">
                <span className="qty-label">Số Lượng</span>
                <div className="detail-qty">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <span className="stock-available">{product.stock} sản phẩm có sẵn</span>
              </div>

              <div className="detail-actions">
                <button className="btn detail-buy-btn" onClick={handleBuy}>
                  Mua ngay
                </button>
              </div>
            </>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div style={{ marginTop: "48px" }}>
          <ProductList title="Sản phẩm cùng danh mục" items={relatedProducts} />
        </div>
      )}
    </>
  );
}