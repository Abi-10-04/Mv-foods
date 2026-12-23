import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices/userSlice";
import categoryReducer from "./slices/category.slice";
import productReducer from "./slices/product.slice";
import bannerReducer from "./slices/banner.slice";
import inventoryReducer from "./slices/inventory.slice";
import cartReducer from "./slices/cart.slice";
import ReviewReducer from "./slices/review.slice";

import shiprocketReducer from "./slices/shiprocketSlice";
import companyProfileReducer from "./slices/companyProfile.slice";
export const store = configureStore({
  reducer: {
    users: userReducer,
    categories: categoryReducer,
    products: productReducer,
    banners: bannerReducer,
    inventory: inventoryReducer,
    cart: cartReducer,
    shiprocket: shiprocketReducer,
    companyProfile: companyProfileReducer,
    reviews: ReviewReducer,
  },
});
