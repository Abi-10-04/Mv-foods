import { createSlice } from "@reduxjs/toolkit";
import { createApiThunk } from "../genericThunk";
import { notification } from "antd";

// ----------------------------------
// 🌍 API Thunks (Reviews)
// ----------------------------------

// ADD REVIEW
export const addReview = createApiThunk("addReview", {
    method: "post",
    url: "/reviews/add",
});

// GET REVIEWS FOR PRODUCT
export const getReviews = createApiThunk("getReviews", {
    method: "get",
    url: "/reviews/product/:productId",
});

// ----------------------------------
// 🗂️ Slice
// ----------------------------------
const reviewSlice = createSlice({
    name: "reviews",
    initialState: {
        list: [],
        loading: false,
        error: null,
        success: false,
    },
    reducers: {
        resetReviewSuccess: (state) => {
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        const thunks = [addReview, getReviews];

        thunks.forEach((thunk) => {
            builder
                // ⏳ Pending
                .addCase(thunk.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                    state.success = false;
                })

                // ✅ Fulfilled
                .addCase(thunk.fulfilled, (state, action) => {
                    state.loading = false;
                    const type = thunk.typePrefix.split("/")[0];

                    switch (type) {
                        case "addReview":
                            // Assuming the API returns { success: true, message: "...", review: { ... } }
                            if (action.payload.review) {
                                state.list.unshift(action.payload.review);
                                state.success = true;
                            }
                            break;

                        case "getReviews":
                            // Assuming the API returns { success: true, reviews: [ ... ] }
                            state.list = action.payload.reviews || [];
                            break;
                    }
                })

                // ❌ Rejected
                .addCase(thunk.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload || "Something went wrong";
                });
        });
    },
});

export const { resetReviewSuccess } = reviewSlice.actions;
export default reviewSlice.reducer;
