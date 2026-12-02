import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import { addToCart, countItems, removeFromCart, updateQuantity } from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

function App() {
  // State của Lab 3
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [onlyInStock, setOnlyInStock] = useState(false); // State cho checkbox còn hàng
  const [showCart, setShowCart] = useState(false);

  // Danh sách sản phẩm được lọc động theo thanh SearchBar
  let visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // Lọc thêm điều kiện chỉ lấy sản phẩm còn hàng (stock > 0) nếu checkbox được bật
  if (onlyInStock) {
    visibleProducts = visibleProducts.filter((p) => p.stock > 0);
  }

  // Các danh mục và khu vực sản phẩm bổ sung của bạn
  const cheapProducts = filterProducts(products, { maxPrice: 300000, sort: "asc" });
  const electronics = filterProducts(products, { category: "Điện tử" });
  const lowStockProducts = products.filter((p) => p.stock >= 1 && p.stock <= 5);

  // Các hàm xử lý giỏ hàng
  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <Header cartCount={countItems(cart)} onCartClick={() => setShowCart(!showCart)} />
      <Banner />
      <main>
        {/* Thanh tìm kiếm và lọc của Lab 3 */}
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          onlyInStock={onlyInStock}
          categories={getCategories(products)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onInStockChange={setOnlyInStock}
        />

        <CategoryList items={products} />
        
        {/* Các khu vực sản phẩm truyền onAdd để bấm thêm vào giỏ */}
        <ProductList title="Kết quả tìm kiếm & Lọc" items={visibleProducts} onAdd={handleAdd} />
        <ProductList title="Sản phẩm nổi bật" items={products} onAdd={handleAdd} />
        <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} onAdd={handleAdd} />
        <ProductList title="Đồ điện tử" items={electronics} onAdd={handleAdd} />
        <ProductList title="Sản phẩm sắp hết hàng" items={lowStockProducts} onAdd={handleAdd} />
      </main>

      {/* Khung giỏ hàng trượt ra khi bấm vào Header */}
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClearCart={handleClearCart}
          onClose={() => setShowCart(false)}
        />
      )}

      <Footer />
    </>
  );
}

export default App;