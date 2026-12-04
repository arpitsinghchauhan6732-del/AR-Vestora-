import React, { useState, useEffect } from 'react';
import { Product, Review } from '../types';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck, RotateCcw, Check, Plus, Minus } from 'lucide-react';

interface ProductDetailModalProps {
  productId: string;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  productId,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onSelectProduct
}) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${productId}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setRelatedProducts(data.relatedProducts || []);
        setReviews(data.reviews || []);
        setSelectedImage(0);
      })
      .catch(err => console.error(err));
  }, [productId]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim()) return;
    setSubmittingReview(true);
    fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId,
        author: newReviewAuthor || 'Student Verified',
        rating: newReviewRating,
        comment: newReviewComment
      })
    })
      .then(res => res.json())
      .then(data => {
        setReviews([data.review, ...reviews]);
        setNewReviewComment('');
        setNewReviewAuthor('');
        setSubmittingReview(false);
      })
      .catch(err => {
        console.error(err);
        setSubmittingReview(false);
      });
  };

  if (!product) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 w-full max-w-md animate-pulse">
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-xl mb-4"></div>
          <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4 mb-2"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-full text-slate-700 dark:text-slate-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-inner relative">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.discountPercentage > 0 && (
                <span className="absolute top-4 left-4 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md">
                  {product.discountPercentage}% OFF
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? 'border-[#F97316] scale-105' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                <span className="font-bold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">{product.category}</span>
                <span className="bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">SKU: {product.sku}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 px-2.5 py-1 rounded-lg text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{product.ratings} ({product.reviewCount} Reviews)</span>
                </div>
                <span className="text-xs text-slate-500">Brand: <strong className="text-slate-800 dark:text-slate-200">{product.brand}</strong></span>
              </div>

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
                  ₹{product.sellingPrice}
                </span>
                {product.mrp > product.sellingPrice && (
                  <span className="text-base text-slate-400 line-through tabular-nums">
                    ₹{product.mrp}
                  </span>
                )}
                <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-md">
                  Inclusive of all taxes
                </span>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity & Buy Actions */}
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-slate-900 dark:text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="flex-1 bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5 text-[#F97316]" />
                  <span>Add {quantity} to Cart</span>
                </button>

                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`p-3.5 rounded-xl border transition-all ${
                    isWishlisted
                      ? 'bg-rose-500 border-rose-500 text-white shadow-md'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] text-slate-500">
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-[#F97316]" />
                  <span>Pan-India Delivery</span>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Verified Quality</span>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg flex flex-col items-center gap-1">
                  <RotateCcw className="w-4 h-4 text-[#F97316]" />
                  <span>7-Day Return Policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Specifications & Reviews */}
        <div className="border-t border-slate-200 dark:border-slate-800 p-6 sm:p-8">
          <div className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <button
              onClick={() => setActiveTab('desc')}
              className={`text-sm font-bold pb-2 transition-colors relative ${
                activeTab === 'desc' ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Description & Details
              {activeTab === 'desc' && <div className="absolute bottom-[-16px] left-0 right-0 h-0.5 bg-[#F97316]"></div>}
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`text-sm font-bold pb-2 transition-colors relative ${
                activeTab === 'specs' ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Specifications
              {activeTab === 'specs' && <div className="absolute bottom-[-16px] left-0 right-0 h-0.5 bg-[#F97316]"></div>}
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`text-sm font-bold pb-2 transition-colors relative ${
                activeTab === 'reviews' ? 'text-[#1E3A8A] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Customer Reviews ({reviews.length})
              {activeTab === 'reviews' && <div className="absolute bottom-[-16px] left-0 right-0 h-0.5 bg-[#F97316]"></div>}
            </button>
          </div>

          <div className="pt-6">
            {activeTab === 'desc' && (
              <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
                <p>{product.description}</p>
                <p>Vestora guarantees genuine publishing quality, secure packaging, and prompt dispatch for all school and college essentials.</p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(product.specifications || {}).map(([key, val]) => (
                  <div key={key} className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm">
                    <span className="font-semibold text-slate-500">{key}</span>
                    <span className="text-slate-900 dark:text-slate-100 font-medium">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Submit review */}
                <form onSubmit={handleAddReview} className="bg-slate-50 dark:bg-slate-800/50 p-4 sm:p-6 rounded-2xl space-y-4">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Leave a Review</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name (e.g. Ramesh Kumar)"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                    />
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                    >
                      <option value="5">5 Stars - Excellent</option>
                      <option value="4">4 Stars - Good</option>
                      <option value="3">3 Stars - Average</option>
                      <option value="2">2 Stars - Poor</option>
                      <option value="1">1 Star - Terrible</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Write your feedback regarding paper quality, packaging, or delivery..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                  ></textarea>
                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="bg-[#F97316] text-white font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-[#ea580c] transition-colors"
                  >
                    {submittingReview ? 'Posting...' : 'Submit Review'}
                  </button>
                </form>

                {/* Review list */}
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-sm text-slate-500">No reviews yet. Be the first to review this product!</p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">{rev.author}</span>
                          <div className="flex items-center gap-1 text-amber-500">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{rev.comment}</p>
                        <span className="text-[11px] text-slate-400">{rev.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-slate-200 dark:border-slate-800 p-6 sm:p-8 bg-slate-50/50 dark:bg-slate-900/50">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Related Products in {product.category}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedProducts.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct(rel)}
                  className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:shadow-md transition-all"
                >
                  <img src={rel.images[0]} alt={rel.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-1">{rel.name}</h4>
                  <p className="text-xs font-bold text-[#F97316] mt-1">₹{rel.sellingPrice}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
