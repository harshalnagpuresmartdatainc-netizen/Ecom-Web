"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Hero from "@/components/layout/Hero";
import GenderCollectionSection from "@/components/products/GenderCollectionSection";
import NewArrivals from "@/components/products/NewArrivals";
import ProductGrid from "@/components/products/ProductGrid";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "@/store/slices/productsSlice";
import { productService } from "@/api/services";

export default function HomePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);
  const [bestSellerLoading, setBestSellerLoading] = useState(false);
  const [bestSellerError, setBestSellerError] = useState(null);

  const handleShowMoreBestSellers = () => {
    router.push("/collections/all?sort_by=popular");
  };

  useEffect(() => {
    dispatch(
      fetchProductsByFilters({
        gender: "Women",
        category: "Bottom Wear",
        limit: 8,
      })
    );

    const fetchBestSellers = async () => {
      setBestSellerLoading(true);
      setBestSellerError(null);
      try {
        const response = await productService.fetchProducts({
          sort_by: "popular",
          page_size: 8,
        });

        let productsData = [];
        if (response?.products && Array.isArray(response.products)) {
          productsData = response.products;
        } else if (Array.isArray(response)) {
          productsData = response;
        }

        if (productsData.length === 0) {
          const bestSeller = await productService.fetchBestSeller();
          productsData = bestSeller ? [bestSeller] : [];
        }

        setBestSellerProducts(productsData);
      } catch (err) {
        console.error("Error fetching best sellers:", err);
        setBestSellerError(err.message);
        setBestSellerProducts([]);
      } finally {
        setBestSellerLoading(false);
      }
    };

    fetchBestSellers();
  }, [dispatch]);

  return (
    <div className="bg-white w-full">
      <Hero />
      <GenderCollectionSection />
      <div className="container bg-white pt-[40px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-bold text-[26px] leading-[34px] sm:text-[30px] sm:leading-[38px] md:text-[36px] md:leading-[48px] text-[#374151] mb-4">
          Top Sellers
        </h2>
        <p className="text-center text-[#555555] font-normal text-[14px] sm:text-[16px] md:text-[20px] mb-10">
          Browse our top-selling products
        </p>
        <ProductGrid products={bestSellerProducts} loading={bestSellerLoading} error={bestSellerError} />
        <div className="flex items-center justify-center mt-[42px] mb-[54px]">
          <button
            type="button"
            onClick={handleShowMoreBestSellers}
            className="flex items-center justify-center rounded-[50px] bg-[linear-gradient(90deg,#2B2B2B_0%,#DDAE8C_100%)] border border-[#E5E7EB] text-white py-[13px] px-[51px] font-normal text-[16px] uppercase"
          >
            Show More
          </button>
        </div>
      </div>
      <NewArrivals />
    </div>
  );
}
