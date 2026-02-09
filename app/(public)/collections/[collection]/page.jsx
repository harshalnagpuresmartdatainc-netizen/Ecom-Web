"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "@/components/products/FilterSidebar";
import SortOptions from "@/components/products/SortOptions";
import ProductGrid from "@/components/products/ProductGrid";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "@/store/slices/productsSlice";

export default function CollectionPage() {
  const params = useParams();
  const collection = params.collection;
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();
  const { products, loading, error, pagination } = useSelector((state) => state.products);
  const queryParams = Object.fromEntries([...searchParams]);

  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");

  const formatCollectionName = (collectionParam) => {
    if (!collectionParam || collectionParam === ":collection" || collectionParam === "all" || collectionParam === "undefined" || collectionParam === "null") return null;
    try {
      let formatted = decodeURIComponent(collectionParam);
      if (formatted.includes("-") || formatted.includes("_")) {
        formatted = formatted.replace(/[-_]/g, " ").split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");
      } else {
        formatted = formatted.split(" ").map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");
      }
      return formatted;
    } catch { return collectionParam; }
  };

  useEffect(() => {
    const formattedCollection = formatCollectionName(collection);
    const filters = { ...queryParams };
    if (formattedCollection) filters.collection = formattedCollection;
    if (!filters.page) filters.page = 1;
    if (!filters.page_size) filters.page_size = 20;
    dispatch(fetchProductsByFilters(filters));
  }, [collection, dispatch, searchParams]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handler = (e) => { if (sidebarRef.current && !sidebarRef.current.contains(e.target)) setIsSidebarOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => { setSearchQuery(searchParams.get("search") || ""); }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams.toString());
    if (searchQuery.trim()) newParams.set("search", searchQuery.trim());
    else newParams.delete("search");
    newParams.set("page", "1");
    router.push(`/collections/${collection}?${newParams.toString()}`);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("search");
    newParams.set("page", "1");
    router.push(`/collections/${collection}?${newParams.toString()}`);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set("page", newPage.toString());
    router.push(`/collections/${collection}?${newParams.toString()}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const totalPages = pagination?.total ? Math.ceil(pagination.total / (pagination.page_size || 20)) : 1;
  const currentPage = parseInt(searchParams.get("page")) || pagination?.page || 1;

  return (
    <>
      <section className="w-full bg-[#F9FAFB] flex items-center justify-center lg:px-12">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center pt-[20px] pb-[10px]">
            <div className="max-w-md">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-[10px] bg-white border border-[#D1D5DB] rounded-[50px] px-4 h-[48px]">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search text-[#8A8A8A]" viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" /></svg>
                <input type="text" placeholder="Search for anything..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full text-[14px] text-[#6B7280] focus:outline-none" />
                {searchQuery && (
                  <button type="button" onClick={handleClearSearch} className="flex items-center justify-center text-[#8A8A8A] hover:text-[#6B7280] transition-colors" aria-label="Clear search">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z" /></svg>
                  </button>
                )}
              </form>
            </div>
            <div>
              <ul className="hidden sm:flex text-sm font-medium text-center gap-[10px] -space-x-px">
                {["Men's Fashion", "Women's Fashion", "Men Accessories", "Women Accessories", "Discount Deals"].map((cat) => (
                  <li key={cat}><span className="inline-block whitespace-nowrap rounded-[24px] border border-[#ECEEF2] bg-white px-4 py-2.5 text-[14px] text-[#8A8A8A] hover:bg-[linear-gradient(90deg,#2B2B2B_0%,#DDAE8C_100%)] hover:text-white cursor-pointer">{cat}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-auto lg:px-12 flex items-center justify-center w-full">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <button onClick={toggleSidebar} className="lg:hidden border p-2 flex justify-center items-center"><FaFilter className="mr-2" /></button>
          <div className="my-[12px] flex items-center justify-between">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-2">
                <li className="inline-flex items-center"><span className="text-sm font-medium text-[#8B949E]">Home</span></li>
                <li><span className="text-sm text-[#8B949E] mx-1">/</span><span className="text-sm font-medium text-[#8B949E]">Shop</span></li>
              </ol>
            </nav>
            <div className="flex items-baseline justify-center mt-2">
              <span className="text-[#6B7280]">Sort by:</span>
              <SortOptions />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row lg:gap-6 lg:items-start lg:relative">
            <div ref={sidebarRef} className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-0 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:relative lg:translate-x-0 lg:inset-auto mb-8 lg:mb-0 lg:w-[280px] lg:flex-shrink-0 lg:self-start lg:min-w-[280px] lg:max-w-[280px]`}>
              <FilterSidebar />
            </div>
            <div className="flex-grow p-6 lg:min-w-0 lg:flex-1">
              <h2 className="font-normal text-[26px] text-center text-[#374151]">Discover the Latest Pieces by <span className="text-[#C98A5C]">NADINE</span></h2>
              <p className="font-normal text-[16px] text-center text-[#797979] mb-4">Luxury fashion designed for timeless confidence.</p>
              <ProductGrid products={products} loading={loading} error={error} />
              {totalPages > 1 && (
                <div className="flex items-center justify-end mt-4">
                  <nav className="flex items-center gap-[6px]" aria-label="Pagination">
                    <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="min-h-9.5 min-w-9.5 py-2 px-2.5 inline-flex justify-center items-center text-sm rounded bg-gray-300 border border-gray-200 text-gray-800 disabled:opacity-50 disabled:pointer-events-none" aria-label="Previous">
                      <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 7).map((page) => (
                      <button key={page} onClick={() => handlePageChange(page)} className={`min-h-9.5 min-w-9.5 py-2 px-3 text-sm rounded border ${currentPage === page ? "bg-[#374151] text-white border-[#374151]" : "bg-white text-gray-800 border-gray-200 hover:bg-gray-100"}`}>{page}</button>
                    ))}
                    <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="min-h-9.5 min-w-9.5 py-2 px-2.5 inline-flex justify-center items-center text-sm rounded bg-gray-300 border border-gray-200 text-gray-800 disabled:opacity-50 disabled:pointer-events-none" aria-label="Next">
                      <svg className="shrink-0 size-3.5" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
                    </button>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
