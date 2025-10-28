"use client";

import CartListClient from "../../components/CartListClient";
import { fetchCarts } from "../../../lib/dummyjson";
import { CartsResponse } from "../../components/types";

export default function ClientCartsPage() {
  const handleFetchCarts = async () => {
    const data: CartsResponse = await fetchCarts(false, "no-store");
    return data.carts;
  };

  return (
    <CartListClient
      renderingMode="Client-side Rendering (useEffect)"
      isLoading={true}
      onFetchCarts={handleFetchCarts}
    />
  );
}
