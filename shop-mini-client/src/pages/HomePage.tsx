import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import Pagination from "../components/Pagination";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import { getErrorMessage } from "../services/api";
import { getCategories, getProducts } from "../services/productService";
import type { Category, ProductPage, ProductSort } from "../types/api";

export default function HomePage() {
  // State gọi dữ liệu từ API (Lab 7)
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // State bộ lọc tìm kiếm & phân trang trên server
  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState<ProductSort>("newest");
  const [page, setPage] = useState(1);

  // Tải danh sách danh mục từ API một lần
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  // Tải sản phẩm từ API mỗi khi điều kiện lọc hoặc trang thay đổi (debounce 400ms)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getProducts({
        keyword: keyword.trim() || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => {
          setData(res);
          setError("");
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timer);
  }, [keyword, categoryId, sort, page]);

  // Đổi bộ lọc thì quay về trang 1
  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  // Tự động lọc ẩn sản phẩm hết hàng (stock <= 0) cho các khu vực hiển thị bên dưới
  const products = data?.items ?? [];
  const inStockProducts = products.filter((p) => p.stock > 0);

  // Các khu vực sản phẩm bổ sung giữ nguyên từ giao diện của bạn
  const cheapProducts = inStockProducts
    .filter((p) => p.price < 300000)
    .sort((a, b) => a.price - b.price);
  const electronics = inStockProducts.filter((p) => p.category === "Điện tử");
  const lowStockProducts = inStockProducts.filter((p) => p.stock >= 1 && p.stock <= 5);

  return (
    <>
      <Banner />

      <div style={{ marginTop: "32px" }}>
        {/* Thanh tìm kiếm và lọc */}
        <SearchBar
          keyword={keyword}
          categoryId={categoryId}
          sort={sort}
          categories={categories}
          onKeywordChange={(v) => changeFilter(() => setKeyword(v))}
          onCategoryChange={(v) => changeFilter(() => setCategoryId(v))}
          onSortChange={(v) => changeFilter(() => setSort(v))}
        />

        {error && <p className="container status error">{error}</p>}
        {loading && !data && <p className="container status">Đang tải sản phẩm...</p>}

        {data && (
          <div className={loading ? "loading-fade" : ""}>
            <CategoryList items={inStockProducts} />

            {/* Danh sách sản phẩm trả về từ API (có phân trang server) */}
            <ProductList title="Sản phẩm" items={data.items} />
            <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />

            {/* Các khu vực sản phẩm bổ sung của bạn */}
            {cheapProducts.length > 0 && (
              <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} />
            )}
            {electronics.length > 0 && (
              <ProductList title="Đồ điện tử" items={electronics} />
            )}
            {lowStockProducts.length > 0 && (
              <ProductList title="Sản phẩm sắp hết hàng" items={lowStockProducts} />
            )}
          </div>
        )}
      </div>
    </>
  );
}