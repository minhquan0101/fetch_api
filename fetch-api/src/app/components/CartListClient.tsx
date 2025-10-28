'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Cart } from './types';
import { CartCard, Input, Button, LoadingMessage, ErrorMessage } from './ui';

interface CartListClientProps {
  initialCarts?: Cart[];
  renderingMode: string;
  error?: string;
  isLoading?: boolean;
  onFetchCarts?: () => Promise<Cart[]>;
}

const ITEMS_PER_PAGE = 5;

const CartListClient: React.FC<CartListClientProps> = ({
  initialCarts = [],
  renderingMode,
  error: initialError,
  isLoading: propIsLoading = false,
  onFetchCarts,
}) => {
  const [carts, setCarts] = useState<Cart[]>(initialCarts);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<
    'total' | 'discountedTotal' | 'totalProducts'
  >('total');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState<string | undefined>(initialError);
  const [isLoading, setIsLoading] = useState(propIsLoading);

  useEffect(() => {
    if (onFetchCarts) {
      setIsLoading(true);
      onFetchCarts()
        .then((data) => {
          setCarts(data);
          setError(undefined);
        })
        .catch((err) => {
          setError(`Failed to load carts: ${err.message || err}`);
          setCarts([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setCarts(initialCarts);
      setError(initialError);
    }
  }, [initialCarts, initialError, onFetchCarts]);

  const filteredCarts = useMemo(() => {
    if (!searchQuery) return carts;
    const lowerCaseQuery = searchQuery.toLowerCase();
    return carts.filter(
      (cart) =>
        cart.id.toString().includes(lowerCaseQuery) ||
        cart.products.some((product) =>
          product.title.toLowerCase().includes(lowerCaseQuery)
        )
    );
  }, [carts, searchQuery]);

  const sortedCarts = useMemo(() => {
    return [...filteredCarts].sort((a, b) => {
      const fieldA = a[sortField];
      const fieldB = b[sortField];

      if (typeof fieldA === 'number' && typeof fieldB === 'number') {
        return sortOrder === 'asc' ? fieldA - fieldB : fieldB - fieldA;
      }
      return 0;
    });
  }, [filteredCarts, sortField, sortOrder]);

  const paginatedCarts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return sortedCarts.slice(startIndex, endIndex);
  }, [sortedCarts, currentPage]);

  const totalPages = Math.ceil(sortedCarts.length / ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">
          Carts - {renderingMode}{' '}
          {renderingMode === 'Client-side Rendering (useEffect)' &&
            '(Loading carts...)'}
        </h1>
        <LoadingMessage message="Loading carts..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Carts - {renderingMode}</h1>
        <ErrorMessage message={error} />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Carts - {renderingMode}</h1>

      {/* Controls */}
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <Input
          placeholder="Search by cart ID or product title..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="flex-grow max-w-sm"
        />

        <div className="flex items-center gap-2">
          <label htmlFor="sortField" className="text-gray-700">
            Sort by:
          </label>
          <select
            id="sortField"
            value={sortField}
            onChange={(e) =>
              setSortField(
                e.target.value as 'total' | 'discountedTotal' | 'totalProducts'
              )
            }
            className="p-2 border rounded"
          >
            <option value="total">Total</option>
            <option value="discountedTotal">Discounted Total</option>
            <option value="totalProducts">Total Products</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            className="p-2 border rounded"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-gray-700">
          Showing {paginatedCarts.length} of {sortedCarts.length} carts (page{' '}
          {currentPage}/{totalPages})
        </span>
        <div className="flex gap-2">
          <Button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </Button>
          <span className="p-2 border rounded">{currentPage}</span>
          <Button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Cart List */}
      {paginatedCarts.length === 0 ? (
        <div className="text-center p-8 border rounded-lg bg-gray-50 text-gray-600">
          No carts match your search.
        </div>
      ) : (
        <div>
          {paginatedCarts.map((cart) => (
            <CartCard key={cart.id} cart={cart} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CartListClient;