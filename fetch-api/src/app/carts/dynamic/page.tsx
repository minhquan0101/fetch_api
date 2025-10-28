import CartListClient from "../../components/CartListClient";
import { fetchCarts } from "../../../lib/dummyjson";
import { CartsResponse } from "../../components/types";

export const dynamic = "force-dynamic";

export default async function DynamicCartsPage() {
  let carts: CartsResponse["carts"] = [];
  let error: string | undefined;

  try {
    const data: CartsResponse = await fetchCarts(false, "no-store");
    carts = data.carts;
  } catch (err: any) {
    console.error("DynamicCartsPage fetch error:", err);
    error = err.message || "Failed to fetch carts for dynamic rendering.";
  }

  return (
    <CartListClient
      initialCarts={carts}
      renderingMode="Dynamic Rendering (no-store)"
      error={error}
    />
  );
}
