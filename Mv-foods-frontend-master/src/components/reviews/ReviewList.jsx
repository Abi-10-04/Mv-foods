import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Rate, Progress, Button } from "antd";
import { getReviews } from "../../store/slices/review.slice";
import ReviewModal from "./ReviewModal";

const ReviewList = ({ productId }) => {
    const dispatch = useDispatch();
   const { list: reviews = [], loading = false } =
  useSelector((state) => state.reviews || {});

    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        if (productId) {
            dispatch(getReviews({ productId }));
        }
    }, [dispatch, productId]);

    // Calculate Ratings
    const totalReviews = reviews.length;
    const averageRating = totalReviews
        ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1)
        : "0.0";

    const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
        const floored = Math.floor(r.rating);
        if (starCounts[floored] !== undefined) starCounts[floored]++;
    });

    return (
        <div className="py-10">
            <h2 className="text-2xl font-bold mb-6">Reviews</h2>

            <div className="flex flex-col md:flex-row gap-10">
                {/* LEFT: Summary Dashboard */}
                <div className="md:w-1/3 space-y-4">
                    <div>
                        <span className="text-5xl font-bold">{averageRating}</span>
                        <div className="flex flex-col mt-2">
                            <Rate disabled allowHalf value={parseFloat(averageRating)} style={{ color: "#2E8B57" }} />
                            {/* Note: Antd default star color is yellow, using gray to match image style somewhat or keep standard */}
                            <span className="text-gray-500 text-sm mt-1">{totalReviews} ratings</span>
                        </div>
                    </div>

                    <div className="space-y-1">
                        {[5, 4, 3, 2, 1].map((star) => (
                            <div key={star} className="flex items-center gap-2 text-sm">
                                <span className="w-6 text-right">{star}.0</span>
                                <Progress
                                    percent={totalReviews ? (starCounts[star] / totalReviews) * 100 : 0}
                                    showInfo={false}
                                    strokeColor="#e6e6e6" // Light grey bars
                                    railColor="#f5f5f5"
                                    className="flex-1 m-0"
                                />
                                <span className="w-6 text-right text-gray-400">{starCounts[star]}</span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4">
                        <Button
                            type="!primary"
                            className="bg-[#2E8B57] hover:bg-black border-none px-8 py-2 h-auto text-base rounded-md"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Write a Review
                        </Button>
                    </div>
                </div>

                {/* RIGHT: Review Items */}
                <div className="md:w-2/3 space-y-6">
                    {reviews.length === 0 ? (
                        <p className="text-gray-500 italic">No reviews yet. Be the first to share your experience!</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {reviews.map((review) => (
                                <div
                                    key={review._id}
                                    className="bg-white border border-[#2E8B57] rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
                                >
                                    <div className="flex items-start gap-4 relative z-10">
                                        {/* Creative Avatar Card */}
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 rounded-lg bg-[#2E8B57] bg-opacity-10 border border-[#2E8B57] flex items-center justify-center text-white font-bold text-xl shadow-sm">
                                                {review.user?.name ? review.user.name[0].toUpperCase() : "U"}
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                                                <h4 className="font-bold text-lg text-gray-800 leading-tight">
                                                    {review.title || "Review"}
                                                </h4>
                                                <span className="text-xs text-gray-400 font-medium">
                                                    {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </span>
                                            </div>

                                            <div className="mb-2">
                                                <Rate disabled value={review.rating} className="text-sm" />
                                            </div>

                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {review.comment}
                                            </p>

                                            <div className="mt-3 flex items-center gap-2">
                                                <span className="text-xs font-semibold text-[#2E8B57] bg-green-50 px-2 py-0.5 rounded-full">
                                                    Verified Buyer
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    - {review.user?.name || "Verified User"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <ReviewModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                productId={productId}
            />
        </div>
    );
};

export default ReviewList;
