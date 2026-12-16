import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import type { Order } from "../types/api";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((data) => {
        setOrder(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải thông tin đơn hàng...</p>;

  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <div className="order-summary">
        <h2>Đặt hàng thành công · Đơn #{order.id}</h2>
        <p>
          Người nhận: <strong>{order.customerName}</strong> ({order.phone})
        </p>
        <p>Địa chỉ: {order.address}</p>
        <p>Trạng thái: {order.status}</p>

        <hr />
        <h3>Chi tiết đơn hàng</h3>
        {order.items.map((item) => (
          <p key={item.productId}>
            {item.name} × {item.quantity} ({formatPrice(item.unitPrice)})
            <span>{formatPrice(item.unitPrice * item.quantity)}</span>
          </p>
        ))}

        <p className="order-total">
          Tổng cộng <strong>{formatPrice(order.total)}</strong>
        </p>

        <div style={{ marginTop: "20px" }}>
          <Link to="/" className="btn">
            ← Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    </div>
  );
}