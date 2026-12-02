"use client";

import { Suspense } from "react";
import "./itempage.css";
import PageHeader from "../mainPage/PageHeader";
import Breadcrumbs from "../breadcrumbs";
import ItemPageHorizontal from "./itempagehorizontal";
import { useSearchParams } from "next/navigation";

function ItemPageContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  return (
    <>
      <PageHeader />
      <Breadcrumbs />
      <div className="item-page-content">
        <ItemPageHorizontal id={id} />
      </div>
    </>
  );
}

export default function ItemPage() {
  return (
    <Suspense fallback={null}>
      <ItemPageContent />
    </Suspense>
  );
}
