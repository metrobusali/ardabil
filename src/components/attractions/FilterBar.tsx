'use client';

import { useState } from 'react';

interface FilterBarProps {
  categories: string[];
  onFilterChange: (filters: { searchQuery: string; category: string }) => void;
}

const FilterBar = ({ categories, onFilterChange }: FilterBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setSearchQuery(newQuery);
    onFilterChange({ searchQuery: newQuery, category: selectedCategory });
  };

  const handleCategoryClick = (category: string) => {
    const newCategory = category;
    setSelectedCategory(newCategory);
    onFilterChange({ searchQuery, category: newCategory });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="جستجو بر اساس نام..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="border border-gray-300 rounded-lg px-4 py-2 flex-grow"
        />
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleCategoryClick('All')}
            className={`px-4 py-2 rounded-full text-sm ${selectedCategory === 'All' ? 'bg-primary-green text-white' : 'bg-gray-200'}`}
          >
            همه
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`px-4 py-2 rounded-full text-sm ${selectedCategory === category ? 'bg-primary-green text-white' : 'bg-gray-200'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
