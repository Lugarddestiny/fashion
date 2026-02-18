import React from "react";

const FilterSidebar = ({
  selectedCategory,
  setSelectedCategory,
  selectedSizes,
  setSelectedSizes,
  selectedPriceRange,
  setSelectedPriceRange,
  clearFilters,
}) => {
  const categories = [
    "All",
    "Tops",
    "Bottoms",
    "Dresses",
    "Knitwear",
    "Outerwear",
  ];
  const sizes = ["XS", "S", "M", "L", "XL"];
  const priceRanges = [
    { label: "Under $100", min: 0, max: 100 },
    { label: "$100 - $200", min: 100, max: 200 },
    { label: "$200 - $300", min: 200, max: 300 },
    { label: "$300+", min: 300, max: Infinity },
  ];

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm sticky top-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-medium text-gray-900">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-gray-500 hover:text-red-600 transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`block w-full text-left px-2 py-1.5 text-sm rounded transition-colors ${
                selectedCategory === category
                  ? "text-red-600 bg-red-50"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-3">Price</h4>
        <div className="space-y-2">
          {priceRanges.map((range, index) => (
            <button
              key={index}
              onClick={() =>
                setSelectedPriceRange(
                  selectedPriceRange?.label === range.label ? null : range,
                )
              }
              className={`block w-full text-left px-2 py-1.5 text-sm rounded transition-colors ${
                selectedPriceRange?.label === range.label
                  ? "text-red-600 bg-red-50"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-8">
        <h4 className="font-medium text-gray-900 mb-3">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`w-10 h-10 flex items-center justify-center text-sm border rounded transition-colors ${
                selectedSizes.includes(size)
                  ? "border-red-600 text-red-600 bg-red-50"
                  : "border-gray-300 text-gray-600 hover:border-gray-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Active Filters */}
      {(selectedCategory !== "All" ||
        selectedSizes.length > 0 ||
        selectedPriceRange) && (
        <div className="pt-6 border-t border-gray-100">
          <h4 className="font-medium text-gray-900 mb-2">Active Filters</h4>
          <div className="flex flex-wrap gap-2">
            {selectedCategory !== "All" && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {selectedCategory}
              </span>
            )}
            {selectedSizes.map((size) => (
              <span
                key={size}
                className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
              >
                Size: {size}
              </span>
            ))}
            {selectedPriceRange && (
              <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {selectedPriceRange.label}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterSidebar;
