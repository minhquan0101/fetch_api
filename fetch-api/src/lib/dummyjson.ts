const BASE_URL = "https://dummyjson.com";

export async function fetchCarts(
  revalidate?: number | false,
  cache: RequestCache = "force-cache"
) {
  try {
    const options: RequestInit = {
      cache: cache,
    };

    if (revalidate !== undefined) {
      options.next = { revalidate };
    }

    const res = await fetch(`${BASE_URL}/carts`, options);

    if (!res.ok) {
      throw new Error(`Failed to fetch carts: ${res.statusText}`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching carts:", error);
    throw error;
  }
}
