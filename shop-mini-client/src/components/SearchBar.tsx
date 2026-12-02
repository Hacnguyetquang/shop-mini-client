import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  onlyInStock: boolean;
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockChange: (value: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      <div className="search-bar-inputs">
        <input
          type="text"
          placeholder="Tìm sản phẩm..."
          value={props.keyword}
          onChange={(e) => props.onKeywordChange(e.target.value)}
        />
        <select value={props.category} onChange={(e) => props.onCategoryChange(e.target.value)}>
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
        >
          <option value="">Sắp xếp mặc định</option>
          <option value="asc">Giá tăng dần</option>
          <option value="desc">Giá giảm dần</option>
        </select>
      </div>

      {/* Checkbox và nhãn được gói gọn chuyên nghiệp */}
      <label className="stock-checkbox-label">
        <input
          type="checkbox"
          checked={props.onlyInStock}
          onChange={(e) => props.onInStockChange(e.target.checked)}
        />
        <span>Chỉ hiển thị sản phẩm còn hàng</span>
      </label>
    </div>
  );
}