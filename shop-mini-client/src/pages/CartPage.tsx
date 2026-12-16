import { Link } from "react-router";
import Breadcrumb from "../components/Breadcrumb";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();
  
  // Giao diện giỏ hàng trống có biểu tượng giỏ hàng
  if (items.length === 0) {
    return (
      <div className="container">
        <Breadcrumb items={[{ label: "Giỏ hàng" }]} />
        <div className="empty-cart-box">
          <div className="empty-cart-icon">
            <svg
              width="56"
              height="56"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <h3>Giỏ hàng đang trống</h3>
          <p>Chưa có sản phẩm nào trong giỏ hàng của bạn.</p>
          <Link to="/" className="empty-cart-btn">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumb items={[{ label: "Giỏ hàng" }]} />
      <h2 className="section-title">Giỏ hàng</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>
                <Link to={`/products/${product.id}`} className="cart-product-cell">
                  <img
                    src={product.image || "https://placehold.co/400x300?text=ShopMini"}
                    alt={product.name}
                    className="cart-item-img"
                  />
                  <span>{product.name}</span>
                </Link>
              </td>
              <td>{formatPrice(product.price)}</td>
              <td>
                <div className="qty">
                  <button onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => changeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>{formatPrice(product.price * quantity)}</td>
              <td>
                <button className="link-btn" onClick={() => remove(product.id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn-clear-cart" onClick={clear}>
            Xóa hết
          </button>
          <Link to="/checkout" className="btn">
            Đặt hàng
          </Link>
        </div>
      </div>
    </div>
  );
}