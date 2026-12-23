import { useRef, useState, useEffect } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../store/slices/category.slice";
import { Link } from "react-router-dom";
import { ENV } from "../../config/env";

const CollectionCarousel = () => {
  const dispatch = useDispatch();
  const { list: categories, loading } = useSelector(
    (state) => state.categories
  );

  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const itemWidth = window.innerWidth < 640 ? 120 : 156;
    const scrollAmount = itemWidth * 3;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });

    setTimeout(checkScroll, 300);
  };

  const checkScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 10);
    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
        container.scrollWidth - 10
    );
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    checkScroll();
    container.addEventListener("scroll", checkScroll);
    window.addEventListener("resize", checkScroll);

    return () => {
      container.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  if (loading || !categories.length) return null;

  return (
    <div className="relative bg-[#CAE5CE] border-2 mt-5 border-[#2E8B57] rounded-3xl py-6 px-2 shadow-lg">
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#2E8B57] text-white flex items-center justify-center"
        >
          <LeftOutlined />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth px-8"
        style={{ scrollbarWidth: "none" }}
      >
        {categories.map((cat) => {
          const imageUrl = cat.image?.url
            ? `${ENV.API_BASE_URL}${cat.image.url}`
            : "/placeholder.png";

          return (
            <Link
              key={cat._id}
              to={`/category/${cat.slug}`}
              className="min-w-[120px] sm:min-w-[150px] flex flex-col items-center cursor-pointer group"
            >
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white border-4 border-[#2E8B57] overflow-hidden shadow-xl group-hover:scale-110 transition">
                <img
                  src={imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-3 font-bold text-gray-800 group-hover:text-green-700">
                {cat.name}
              </p>
            </Link>
          );
        })}
      </div>

      {canScrollRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#2E8B57] text-white flex items-center justify-center"
        >
          <RightOutlined />
        </button>
      )}
    </div>
  );
};

export default CollectionCarousel;
