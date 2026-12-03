import { Link } from "react-router";
import Breadcrumb from "../components/Breadcrumb";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container">
        <Breadcrumb items={[{ label: "Giỏ hàng" }]} />
        <div className="status">
          <p>Giỏ hàng đang trống.</p>
          <Link to="/">← Tiếp tục mua sắm</Link>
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
                  <img src={product.image} alt={product.name} className="cart-item-img" />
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
          <button className="btn" disabled>
            Đặt hàng (buổi 7)
          </button>
        </div>
      </div>
    </div>
  );
}