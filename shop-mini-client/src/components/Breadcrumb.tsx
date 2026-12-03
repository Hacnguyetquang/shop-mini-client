import { Link } from "react-router";

export type BreadcrumbItem = {
  label: string;
  to?: string; // Nếu không truyền 'to' thì đây là trang hiện tại (không bấm được)
};

type Props = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: Props) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Trang chủ</Link>
      {items.map((item, index) => (
        <span key={index} className="breadcrumb-segment">
          <span className="breadcrumb-sep">/</span>
          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span className="breadcrumb-current">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}