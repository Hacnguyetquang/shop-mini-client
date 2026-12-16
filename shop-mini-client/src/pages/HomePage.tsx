import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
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

  // BTVN Lab 7: Lưu bộ lọc & phân trang trên URL bằng useSearchParams
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") ?? "";
  const categoryId = searchParams.get("categoryId") ?? "";
  const sort = (searchParams.get("sort") as ProductSort) || "newest";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  // Hàm cập nhật bộ lọc lên URL
  const updateParams = (updates: Record<string, string | number | undefined>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (
        value === undefined ||
        value === "" ||
        (key === "page" && Number(value) <= 1) ||
        (key === "sort" && value === "newest")
      ) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    setSearchParams(next);
  };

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
          onKeywordChange={(v) => updateParams({ keyword: v, page: 1 })}
          onCategoryChange={(v) => updateParams({ categoryId: v, page: 1 })}
          onSortChange={(v) => updateParams({ sort: v, page: 1 })}
        />

        {error && <p className="container status error">{error}</p>}
        {loading && !data && <p className="container status">Đang tải sản phẩm...</p>}

        {data && (
          <div className={loading ? "loading-fade" : ""}>
            <CategoryList items={inStockProducts} />

            {/* Danh sách sản phẩm trả về từ API (có phân trang server) */}
            <ProductList title="Sản phẩm" items={data.items} />
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onChange={(nextPage) => updateParams({ page: nextPage })}
            />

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