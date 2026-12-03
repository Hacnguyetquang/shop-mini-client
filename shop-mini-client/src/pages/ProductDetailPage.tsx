import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import Breadcrumb from "../components/Breadcrumb";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    const numId = Number(id);

    Promise.all([getProductById(numId), getProducts()])
      .then(([current, allProducts]) => {
        setProduct(current);
        if (current) {
          const related = allProducts
            .filter((p) => p.category === current.category && p.id !== current.id && p.stock > 0)
            .slice(0, 3);
          setRelatedProducts(related);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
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
        <img src={product.image} alt={product.name} />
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
          <ProductList title="Sản phẩm tương tự" items={relatedProducts} />
        </div>
      )}
    </>
  );
}