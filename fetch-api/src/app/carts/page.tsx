import Link from "next/link";
import { redirect } from "next/navigation";

export default function CartsRootPage() {
  redirect("/carts/static");
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8">Welcome to Carts API Demo</h1>
      <p className="mb-4">Explore different rendering modes for cart data:</p>
      <ul className="list-disc pl-5">
        <li>
          <Link href="/carts/static" className="text-blue-600 hover:underline">
            Static Rendering (SSG + ISR)
          </Link>
        </li>
        <li>
          <Link href="/carts/dynamic" className="text-blue-600 hover:underline">
            Dynamic Rendering (SSR)
          </Link>
        </li>
        <li>
          <Link href="/carts/client" className="text-blue-600 hover:underline">
            Client-side Rendering (CSR)
          </Link>
        </li>
      </ul>
    </div>
  );
}
