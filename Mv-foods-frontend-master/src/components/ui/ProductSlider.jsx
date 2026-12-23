import { useRef } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
// import ProductCard from "./ProductCard";

const ProductSlider = ({ products = [] }) => {
  const sliderRef = useRef(null);

  // ✅ Safety check
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
      
      </p>
    );
  }

  const scroll = (dir) => {
    if (!sliderRef.current) return;

    const containerWidth = sliderRef.current.offsetWidth;

    sliderRef.current.scrollBy({
      left: dir === "left" ? -containerWidth : containerWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      {/* SLIDER */}
      <div
        ref={sliderRef}
        className="
          flex
          overflow-x-auto
          scroll-smooth
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {products.map((item, i) => (
          <div
            key={item._id || i}
            className="
              snap-start
              flex-shrink-0
              px-2
              basis-1/2
              sm:basis-1/2
              md:basis-1/3
              lg:basis-1/4
            "
          >
            <ProductCard product={item} />
          </div>
        ))}
      </div>

      {/* ARROWS */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => scroll("left")}
          className="border rounded-full p-2 hover:bg-[#2E8B57] hover:text-white transition"
        >
          <LeftOutlined />
        </button>

        <button
          onClick={() => scroll("right")}
          className="border rounded-full p-2 hover:bg-[#2E8B57] hover:text-white transition"
        >
          <RightOutlined />
        </button>
      </div>
    </div>
  );
};

export default ProductSlider;
