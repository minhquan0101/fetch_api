import React from "react";
import { Cart, Product } from "./types";

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ children, ...props }) => (
  <button
    className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50"
    {...props}
  >
    {children}
  </button>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({
  ...props
}) => (
  <input
    className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
    {...props}
  />
);

export const CartCard: React.FC<{ cart: Cart }> = ({ cart }) => {
  const [showRawJson, setShowRawJson] = React.useState(false);

  return (
    <div className="border rounded-lg shadow-md p-4 mb-4 bg-white">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold">
          Cart #{cart.id} - Total: {cart.total.toLocaleString("en-US")}{" "}
          (Discounted: {cart.discountedTotal.toLocaleString("en-US")})
        </h3>
        <span className="text-sm text-gray-600">
          Products: {cart.totalProducts} | Quantity: {cart.totalQuantity} |
          User: {cart.userId}
        </span>
      </div>
      <div className="mb-4 text-sm text-gray-700">
        Savings: {(cart.total - cart.discountedTotal).toLocaleString("en-US")} (
        {(((cart.total - cart.discountedTotal) / cart.total) * 100).toFixed(2)}
        %)
      </div>

      <div className="overflow-x-auto mb-2">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thumbnail
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Discount%
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Discounted Total
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {cart.products.map((product) => (
              <tr key={product.id}>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.id}
                </td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-10 h-10 object-cover rounded"
                  />
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.title}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.price.toLocaleString("en-US")}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.quantity}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.discountPercentage.toFixed(2)}%
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.total.toLocaleString("en-US")}
                </td>
                <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                  {product.discountedTotal.toLocaleString("en-US")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button onClick={() => setShowRawJson(!showRawJson)}>
        {showRawJson ? "Hide Raw JSON" : "Show Raw JSON"}
      </Button>
      {showRawJson && (
        <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-60">
          {JSON.stringify(cart, null, 2)}
        </pre>
      )}
    </div>
  );
};

export const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
    <strong className="font-bold">Error!</strong>
    <span className="block sm:inline"> {message}</span>
  </div>
);

export const LoadingMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative">
    <span className="block sm:inline">{message}</span>
  </div>
);
