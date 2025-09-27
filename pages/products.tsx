import Footer from "@/components/product/Footer";
import ProductDetails from "@/components/product/ProductDetails";
import ProductHeader from "@/components/product/ProductHeader";
import Reviews from "@/components/product/Reviews";
import SimilarItems from "@/components/product/SimilarItems";
import { useRequireAuth } from '../lib/auth';

export default function ProductDetailsPage() {
  useRequireAuth('/');
  return (
    <>
      <ProductHeader />
      <ProductDetails />
      <Reviews />
      <SimilarItems />
      <Footer />
    </>
  );
}
