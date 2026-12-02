// export default function Banner() {
//   return (
//     <section className="banner">
//       <div className="container banner-inner">
//         <h2>Siêu sale cuối tháng – Giảm đến 50%</h2>
//         <p>Miễn phí vận chuyển toàn quốc cho đơn hàng từ 300.000đ.</p>
//         <a href="#products" className="btn banner-btn">
//           Mua ngay
//         </a>
//       </div>
//     </section>
//   );
// }
import { useState, useEffect } from "react";
// Import 3 hình ảnh banner AI
import bannerNoel from "../assets/banner-noel.jpg";
import bannerContact from "../assets/banner-contact.jpg";
import bannerDecember from "../assets/banner-december.jpg";

const slides = [
  {
    image: bannerNoel,
    title: "Giáng Sinh Rực Rỡ – Siêu Sale Mùa Lễ Hội",
    subtitle: "Ưu đãi lên đến 50% + Quà tặng đặc biệt từ ShopMini",
  },
  {
    image: bannerContact,
    title: "Hệ Thống Cửa Hàng ShopMini",
    subtitle: "123 Đường Nguyễn Huệ, Quận 1, TP. HCM | Hotline: 0909 123 456",
  },
  {
    image: bannerDecember,
    title: "Sự Kiện Tháng 12 – Year End Sale",
    subtitle: "Đón chờ chuỗi ưu đãi bùng nổ cuối năm cùng ShopMini",
  },
];

export default function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Tự động chuyển slide sau mỗi 5 giây
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="custom-banner-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`custom-banner-slide ${index === currentIndex ? "active" : ""}`}
        >
          <img src={slide.image} alt={slide.title} className="custom-slide-img" />
          <div className="custom-banner-overlay"></div>
          <div className="custom-banner-content container">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
            <button className="custom-banner-btn">Khám phá ngay</button>
          </div>
        </div>
      ))}

      {/* Nút bấm chuyển slide trái / phải */}
      <button className="custom-slider-btn prev" onClick={prevSlide} aria-label="Slide trước">
        ❮
      </button>
      <button className="custom-slider-btn next" onClick={nextSlide} aria-label="Slide tiếp theo">
        ❯
      </button>

      {/* Dấu chấm tròn (Dots) điều hướng phía dưới */}
      <div className="custom-slider-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`custom-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}