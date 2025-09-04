'use client'

import { useState } from 'react'
import { useTheme } from '@/contexts/ThemeContext'

const categories = [
  'All', 'Music', 'Gaming', 'News', 'Sports', 'Learning', 'Fashion', 'Movies', 
  'Technology', 'Cooking', 'Travel', 'Comedy', 'Science', 'Art', 'Health'
]

export default function CategoryTabs() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { isDarkMode } = useTheme()

  return (
    <div className={`flex gap-3 px-6 py-3 overflow-x-auto scrollbar-hide border-b ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveCategory(category)}
          className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
            activeCategory === category
              ? (isDarkMode ? 'bg-white text-black' : 'bg-gray-900 text-white')
              : (isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}