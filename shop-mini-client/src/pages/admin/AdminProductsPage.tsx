import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import type { Category } from "../../types/api";
import type { Product } from "../../data/products";

const EMPTY: ProductInput = {
  name: "",
  price: 0,
  stock: 0,
  categoryId: 0,
  image: "",
  description: "",
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = () => {
    setLoading(true);
    Promise.all([getProducts({ limit: 50 }), getCategories()])
      .then(([prodPage, cats]) => {
        setProducts(prodPage.items);
        setCategories(cats);
        if (!editingId && cats.length > 0 && form.categoryId === 0) {
          setForm((prev) => ({ ...prev, categoryId: cats[0].id }));
        }
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({
      ...EMPTY,
      categoryId: categories[0]?.id ?? 0,
    });
  };

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setError("");
    setMessage("");
    const matchedCategory = categories.find((c) => c.name === p.category);
    setForm({
      name: p.name,
      price: p.price,
      stock: p.stock,
      categoryId: p.categoryId ?? matchedCategory?.id ?? categories[0]?.id ?? 1,
      image: p.image || "",
      description: p.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      if (editingId) {
        await updateProduct(editingId, form);
        setMessage("Đã cập nhật sản phẩm");
      } else {
        await createProduct(form);
        setMessage("Đã thêm sản phẩm");
      }
      resetForm();
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Xóa "${p.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(p.id);
      setMessage("Đã xóa sản phẩm");
      if (editingId === p.id) resetForm();
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container">
      <h2 className="section-title">Quản trị sản phẩm</h2>

      <form className="form" onSubmit={handleSubmit} style={{ marginBottom: "32px" }}>
        <h3>{editingId ? `Sửa sản phẩm #${editingId}` : "Thêm sản phẩm mới"}</h3>

        <label>
          Tên sản phẩm
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          <label>
            Giá (VNĐ)
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
              required
            />
          </label>
          <label>
            Tồn kho
            <input
              type="number"
              min={0}
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
              required
            />
          </label>
          <label>
            Danh mục
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
              required
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Đường dẫn hình ảnh
          <input
            type="text"
            placeholder="/images/ao-thun.jpg"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
        </label>

        <label>
          Mô tả
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>

        {error && <p className="error">{error}</p>}
        {message && <p style={{ color: "#16a34a", fontWeight: 500 }}>{message}</p>}

        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn" type="submit">
            {editingId ? "Lưu thay đổi" : "Thêm sản phẩm"}
          </button>
          {editingId && (
            <button type="button" className="btn-clear-cart" onClick={resetForm}>
              Hủy sửa
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="status">Đang tải danh sách sản phẩm...</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Kho</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{formatPrice(p.price)}</td>
                <td>{p.stock}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ padding: "6px 12px" }}
                    onClick={() => handleEdit(p)}
                  >
                    Sửa
                  </button>
                  <button
                    type="button"
                    className="btn-clear-cart"
                    style={{ padding: "6px 12px" }}
                    onClick={() => handleDelete(p)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}