import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { fetchBanners } from "../../store/slices/banner.slice";
import { getDeviceImage } from "../../utils/getDeviceImage";
import { ENV } from "../../config/env";
import { useDispatch, useSelector } from "react-redux";

const Banner = () => {
  const [index, setIndex] = useState(0);
  const dispatch = useDispatch();
  const { list: banners, loading } = useSelector((s) => s.banners);

  useEffect(() => {
    dispatch(fetchBanners());
  }, [dispatch]);

  // ⭐ Skeleton Loader UI
  if (loading) {
    return (
      <section className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-2xl bg-gray-200 animate-pulse">
        <div className="absolute inset-0 bg-gray-300 rounded-2xl" />

        {/* fake content skeleton */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-16">
          <div className="max-w-xl">
            <div className="h-8 md:h-12 bg-gray-400 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-400 rounded w-2/3 mb-3"></div>
            <div className="h-4 bg-gray-400 rounded w-1/2 mb-6"></div>

            <div className="h-10 w-32 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!banners || banners.length === 0) {
    console.warn("No active banners found");
    return null;
  }

  const currentBanner = banners[index];

  const imagePath = currentBanner?.images
    ? getDeviceImage(currentBanner.images)
    : null;

  const bannerImage = imagePath
    ? `${ENV.API_BASE_URL}${imagePath}`
    : "https://via.placeholder.com/1920x600?text=Banner";

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <section className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-2xl">
      <div className="absolute inset-0">
        <img
          src={bannerImage}
          alt={currentBanner?.title || "Banner"}
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-black/50 rounded-2xl" />
      </div>

      <div className="relative z-10 h-full flex items-center px-6 md:px-16">
        <div className="max-w-2xl text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {currentBanner?.title}
          </h2>
          <p className="text-lg md:text-xl mb-6">
            {currentBanner?.description}
          </p>

          {currentBanner?.link && (
            <a
              href={currentBanner.link}
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full cursor-pointer font-semibold hover:scale-105 transition"
            >
              Shop Now
            </a>
          )}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full z-20"
        aria-label="Previous banner"
      >
        <LeftOutlined />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-3 rounded-full z-20"
        aria-label="Next banner"
      >
        <RightOutlined />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setIndex(idx)}
            className={`h-3 rounded-full transition-all ${
              idx === index ? "w-8 bg-white" : "w-3 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
