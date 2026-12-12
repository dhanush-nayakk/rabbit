import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Hero from "../components/Layout/Hero";
import GenderCollectionSection from "../components/Products/GenderCollectionSection";
import NewArrival from "../components/Products/NewArrival";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";
import FeaturedCollection from "../components/Products/FeaturedCollection";
import FeaturesSection from "../components/Products/FeaturesSection";
import SectionHeader from "../components/Common/SectionHeader";
import { ProductDetailsSkeleton } from "../components/Common/Skeleton";
import { fetchProductsByFilters } from "../redux/slices/productsSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProduct, setBestSellerProduct] = useState(null);
  const [bestSellerFailed, setBestSellerFailed] = useState(false);

  useEffect(() => {
    dispatch(fetchProductsByFilters({ gender: "Women", category: "Bottom Wear", limit: 8 }));

    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
        );
        setBestSellerProduct(response.data);
      } catch (err) {
        console.error("Error fetching best seller product:", err);
        setBestSellerFailed(true);
      }
    };
    fetchBestSeller();
  }, [dispatch]);

  return (
    <>
      <Hero />
      <GenderCollectionSection />
      <NewArrival />

      {!bestSellerFailed && (
        <section className="border-y border-line py-16 md:py-20" aria-labelledby="best-seller">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader
              id="best-seller"
              title="Best seller"
              description="Our highest-rated piece right now."
            />
            {bestSellerProduct ? (
              <ProductDetails productId={bestSellerProduct._id} embedded />
            ) : (
              <ProductDetailsSkeleton />
            )}
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 py-16 md:px-6 md:py-20" aria-labelledby="women-bottoms">
        <SectionHeader
          id="women-bottoms"
          title="Women's bottom wear"
          description="Shorts, skirts and trousers for warm days."
          action={
            <Link
              to="/collections/all?gender=Women&category=Bottom Wear"
              className="link-underline text-[15px] font-semibold"
            >
              View all
            </Link>
          }
        />
        <ProductGrid products={products} loading={loading} error={error} />
      </section>

      <FeaturedCollection />
      <FeaturesSection />
    </>
  );
};

export default Home;
