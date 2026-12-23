import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import DashboardLayout from "./admin/DashboardLayout";

import Auth from "./admin/Auth";

import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";

import PrimaryNavbar from "./components/navbar/PrimaryNavbar";
import SecondaryNavbar from "./components/navbar/SecondaryNavbar";
import Footer from "./components/sections/footer";

import HomePage from "./pages/homepage";
import About from "./pages/Aboutus";
import FAQ from "./pages/faq";
import ContactForm from "./pages/contact";
import Gifting from "./pages/Coorporate-gifting";
import CartPage from "./pages/cart";
import SingleProduct from "./pages/SingleProduct";
import Collection from "./pages/collection";
import CheckoutPage from "./pages/checkout";

import ScrollToTop from "./ScrollToTop";
import WhatsAppFloat from "./WhatsAppFloat";
import Analytics from "./admin/Analytics";
import { fetchMe } from "./store/slices/userSlice";
import { getCart } from "./store/slices/cart.slice";
import CategoryManagement from "./admin/CategoryManagement";
import ProductManagement from "./admin/ProductManagement";
import BannerManagement from "./admin/BannerManagement";
import InventoryManagement from "./admin/InventoryManagement";
import OrderManagement from "./admin/ordermanagement/OrderManagement";
import RoleManagement from "./admin/RoleManagement";
import LogisticsAnalytics from "./admin/LogisticsAnalytics";
import SnacksProfile from "./admin/SnacksProfile";
import Breadcrumbs from "./components/ui/Breadcrumbs";


function App() {
  const dispatch = useDispatch();
  const location = useLocation();
  const { products, loading } = useSelector((s) => s.products);
  // ✅ TRUE for admin pages
  const isAdminRoute = location.pathname.startsWith("/admin");

  // ✅ TRUE for login page
  const isAuthPage = location.pathname === "/login";

  useEffect(() => {
    dispatch(fetchMe());
    dispatch(getCart());
  }, [dispatch]);

  return (
    <>
      <ScrollToTop />

      {/* ✅ Show navbars only if NOT admin and NOT login page */}
      {!isAdminRoute && !isAuthPage && (
        <>
          <PrimaryNavbar />
          <SecondaryNavbar />
           <Breadcrumbs />  
        </>
      )}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/corporate-gifting" element={<Gifting />} />

        <Route path="/:slug/:name" element={<SingleProduct />} />

        <Route path="/collection" element={<Collection />} />
        <Route path="/category/:slug" element={<Collection />} />

        <Route path="/our-story" element={<About />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/cart" element={<CartPage/>} />
        {/* Public route */}
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Auth />
            </PublicRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Analytics />} />
          <Route path="delivery" element={<LogisticsAnalytics />} />
          <Route path="banner" element={<BannerManagement />} />
          <Route path="inventory" element={<InventoryManagement />} />
          <Route path="category" element={<CategoryManagement />} />
          <Route path="product" element={<ProductManagement />} />
          <Route path="order" element={<OrderManagement />} />
          <Route path="user" element={<RoleManagement />} />
          <Route path="profile" element={<SnacksProfile />} />
        </Route>
      </Routes>

      {/* Footer & WhatsApp float */}
      {!isAdminRoute && !isAuthPage && <Footer />}
      {!isAdminRoute && !isAuthPage && <WhatsAppFloat />}
    </>
  );
}

export default App;
