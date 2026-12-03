export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Cột 1: Thông tin thương hiệu */}
        <div className="footer-col">
          <h3 className="footer-brand">ShopMini</h3>
          <p className="footer-desc">
            Nền tảng mua sắm trực tuyến tiện lợi, cung cấp các sản phẩm công nghệ, gia dụng và thời trang chất lượng cao với mức giá tốt nhất.
          </p>
          <div className="footer-badges">
            <span className="badge-item">✓ Hàng chính hãng</span>
            <span className="badge-item">🚚 Giao nhanh</span>
          </div>
        </div>

        {/* Cột 2: Hỗ trợ khách hàng */}
        <div className="footer-col">
          <h4>Hỗ trợ khách hàng</h4>
          <ul className="footer-links">
            <li><a href="#help">Hướng dẫn mua hàng</a></li>
            <li><a href="#shipping">Chính sách vận chuyển</a></li>
            <li><a href="#return">Đổi trả & Hoàn tiền 30 ngày</a></li>
            <li><a href="#faq">Câu hỏi thường gặp (FAQ)</a></li>
          </ul>
        </div>

        {/* Cột 3: Về ShopMini */}
        <div className="footer-col">
          <h4>Về ShopMini</h4>
          <ul className="footer-links">
            <li><a href="#about">Giới thiệu hệ thống</a></li>
            <li><a href="#privacy">Chính sách bảo mật</a></li>
            <li><a href="#terms">Điều khoản sử dụng</a></li>
            <li><a href="#contact">Liên hệ hợp tác</a></li>
          </ul>
        </div>

        {/* Cột 4: Liên hệ & Thanh toán */}
        <div className="footer-col">
          <h4>Tổng đài hỗ trợ</h4>
          <p className="footer-contact">
            <strong>Hotline:</strong> 1900 0000 (8:00 - 21:00)
          </p>
          <p className="footer-contact">
            <strong>Email:</strong> hotro@shopmini.vn
          </p>
          <div className="payment-methods">
            <span>Thanh toán hỗ trợ:</span>
            <div className="payment-tags">
              <span>COD</span>
              <span>VISA</span>
              <span>MoMo</span>
              <span>VNPay</span>
            </div>
          </div>
        </div>
      </div>

      {/* Thanh bản quyền & Thông tin sinh viên dưới cùng */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 ShopMini · Bài tập môn Công nghệ lập trình hiện đại</p>
          <p className="student-info">
            Thực hiện bởi: <strong>Nguyễn Thị Lan Anh - D23C01A2293</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}