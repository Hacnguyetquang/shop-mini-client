import Breadcrumb from "../components/Breadcrumb";

export default function AboutPage() {
  return (
    <div className="container">
      <Breadcrumb items={[{ label: "Giới thiệu" }]} />
      <h2 className="section-title">Giới thiệu về ShopMini</h2>
      <p style={{ lineHeight: "1.6", color: "#4b5563" }}>
        ShopMini là ứng dụng thương mại điện tử mẫu được xây dựng bằng React, TypeScript và React Router.
      </p>
    </div>
  );
}