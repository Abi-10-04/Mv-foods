import { Link, useLocation } from "react-router-dom";
import { HomeOutlined, RightOutlined } from "@ant-design/icons";

export default function Breadcrumbs() {
  const location = useLocation();

  if (location.pathname === "/") return null;

  let pathnames = location.pathname.split("/").filter((x) => x);

  // remove category for single-product page
  if (pathnames.length === 2) {
    pathnames.shift();
  }

  return (
    <div className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center text-sm font-medium">
        
        <Link to="/" className="flex items-center gap-1 text-green-700 hover:text-green-900">
          <HomeOutlined />
          <span>Home</span>
        </Link>

        {pathnames.map((value, index) => {
          const to = "/" + pathnames.slice(0, index + 1).join("/");

          const formatted = decodeURIComponent(value)
            .replace(/-/g, " ")
            .replace(/\s+/g, " ")
            .trim();

          return (
            <div key={to} className="flex items-center gap-1">
              <RightOutlined className="mx-2 text-gray-400" />

              {index === pathnames.length - 1 ? (
                <span className="text-gray-700">{formatted}</span>
              ) : (
                <Link to={to} className="text-green-700 hover:text-green-900">
                  {formatted}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
