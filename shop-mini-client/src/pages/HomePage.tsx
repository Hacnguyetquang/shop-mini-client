import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts, getCategories } from "../utils/product";
import type { SortOrder } from "../utils/product";

export default function HomePage() {
  // State gọi dữ liệu bất đồng bộ (Lab 4)
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // State bộ lọc tìm kiếm
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  // Tự động lọc ẩn sản phẩm hết hàng (stock <= 0)
  const inStockProducts = products.filter((p) => p.stock > 0);

  // Kiểm tra người dùng có đang tìm kiếm hoặc lọc không
  const isFiltering = keyword.trim() !== "" || category !== "" || sort !== "";

  // Danh sách sản phẩm được lọc động theo thanh SearchBar
  const visibleProducts = filterProducts(inStockProducts, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // Các danh mục và khu vực sản phẩm bổ sung của bạn
  const cheapProducts = filterProducts(inStockProducts, { maxPrice: 300000, sort: "asc" });
  const electronics = filterProducts(inStockProducts, { category: "Điện tử" });
  const lowStockProducts = inStockProducts.filter((p) => p.stock >= 1 && p.stock <= 5);

  return (
    <>
      <Banner />

      <div style={{ marginTop: "32px" }}>
        {/* Thanh tìm kiếm và lọc */}
        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(inStockProducts)}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
        />

        <CategoryList items={inStockProducts} />

        {/* Các khu vực sản phẩm (Lab 4 dùng CartContext bên trong ProductCard nên không cần truyền onAdd) */}
        {isFiltering && (
          <ProductList title="Kết quả tìm kiếm" items={visibleProducts} />
        )}
        <ProductList title="Sản phẩm nổi bật" items={inStockProducts} />
        <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} />
        <ProductList title="Đồ điện tử" items={electronics} />
        <ProductList title="Sản phẩm sắp hết hàng" items={lowStockProducts} />
      </div>
    </>
  );
}