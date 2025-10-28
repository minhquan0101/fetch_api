import CartListClient from "../../components/CartListClient";
import { fetchCarts } from "../../../lib/dummyjson";
import { CartsResponse } from "../../components/types";

export const revalidate = 60;

export default async function StaticCartsPage() {
  let carts: CartsResponse["carts"] = [];
  let error: string | undefined;

  try {
    const data: CartsResponse = await fetchCarts(revalidate);
    carts = data.carts;
  } catch (err: any) {
    console.error("StaticCartsPage fetch error:", err);
    error = err.message || "Failed to fetch carts for static rendering.";
  }

  return (
    <CartListClient
      initialCarts={carts}
      renderingMode="Static Rendering (ISR 60s)"
      error={error}
    />
  );
}
