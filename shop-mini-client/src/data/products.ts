export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
};

export const products: Product[] = [
  { id: 1, name: "Áo thun basic", price: 150000, image: "/images/ao-thun.jpg", category: "Thời trang", stock: 12 },
  { id: 2, name: "Quần jean slim", price: 420000, image: "/images/quan-jean.jpg", category: "Thời trang", stock: 5 },
  { id: 3, name: "Tai nghe Bluetooth", price: 690000, image: "/images/tai-nghe.jpg", category: "Điện tử", stock: 0 },
  { id: 4, name: "Bình giữ nhiệt 500ml", price: 185000, image: "/images/binh-nuoc.jpg", category: "Gia dụng", stock: 20 },
  { id: 5, name: "Balo laptop 15 inch", price: 550000, image: "/images/balo.jpg", category: "Phụ kiện", stock: 8 },
  { id: 6, name: "Chuột không dây", price: 245000, image: "/images/chuot.jpg", category: "Điện tử", stock: 15 },
  { id: 7, name: "Áo khoác kaki", price: 380000, image: "/images/ao-khoac-kaki.jpg", category: "Thời trang", stock: 10 },
  { id: 8, name: "Giày sneaker", price: 520000, image: "/images/giay-sneaker.jpg", category: "Thời trang", stock: 7 },
];