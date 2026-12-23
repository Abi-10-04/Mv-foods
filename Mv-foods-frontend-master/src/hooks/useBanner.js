import { useEffect, useState } from "react";
import { getBanners } from "../api/banner.api";

const useBanner = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await getBanners();

        // ✅ SAFELY ACCESS API DATA
        const bannerList = res?.data ?? [];

        const activeBanners = bannerList.filter(
          (banner) => banner.isActive === true
        );

        setBanners(activeBanners);
      } catch (error) {
        console.error("Failed to fetch banners", error);
        setBanners([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  return { banners, loading };
};

export default useBanner;
