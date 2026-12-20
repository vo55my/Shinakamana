"use client";

import { Suspense } from "react";
import ResultLoading from "@/components/common/ResultLoading";
import SearchResultContent from "@/components/section/search/SearchResultContent";
import { FiFilter } from "react-icons/fi";

export default function SearchResultPage() {
  return (
    <Suspense
      fallback={
        <ResultLoading
          title="SEARCH RESULTS"
          icon={
            <FiFilter className="text-[#FF6363] text-3xl sm:text-4xl md:text-5xl" />
          }
        />
      }
    >
      <SearchResultContent />
    </Suspense>
  );
}
