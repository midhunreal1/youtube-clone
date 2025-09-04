'use client'

import { Search, Menu, Mic, Video, Bell, User, ArrowLeft, Moon, Sun } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useTheme } from '@/contexts/ThemeContext'

interface HeaderProps {
  onMenuClick?: () => void
}

export default function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter()
  const [searchFocused, setSearchFocused] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <header className={`flex items-center justify-between px-4 py-2 border-b sticky top-0 z-50 ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="flex items-center gap-4">
        <Menu 
          className={`w-6 h-6 cursor-pointer rounded p-1 ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} 
          onClick={onMenuClick}
        />
        <div 
          className="flex items-center gap-1 cursor-pointer rounded px-2 py-1"
          onClick={() => router.push('/')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-red-600">
            <path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className={`text-xl font-semibold ml-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>YouTube</span>
        </div>
      </div>

      <div className="flex items-center flex-1 max-w-2xl mx-4 rounded-l-full">
        <div className={`flex items-center w-full transition-all duration-200 ${searchFocused ? 'shadow-lg rounded-l-full' : ''}`}>
          <div className={`flex items-center flex-1 border rounded-l-full ${isDarkMode ? 'border-gray-600 bg-black' : 'border-gray-300 bg-white'}`}>
            {searchFocused && (
              <ArrowLeft 
                className={`w-5 h-5 ml-4 cursor-pointer ${isDarkMode ? 'text-white' : 'text-black'}`} 
                onClick={() => setSearchFocused(false)}
              />
            )}
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className={`flex-1 px-4 py-2 bg-transparent focus:outline-none rounded-l-full ${isDarkMode ? 'text-white placeholder-gray-400' : 'text-black placeholder-gray-500'} ${searchFocused ? 'pl-2' : ''}`}
            />
          </div>
          <button className={`px-6 py-2.5 border border-l-0 rounded-r-full transition-colors ${isDarkMode ? 'bg-black border-gray-600 hover:bg-gray-800' : 'bg-gray-50 border-gray-300 hover:bg-gray-100'}`}>
            <Search className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
          </button>
        </div>
        <div className="relative ml-4">
          <button className={`p-2.5 rounded-full transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`} title="Search with your voice">
            <Mic className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2">
          <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`} title="Create">
            <Video className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-black'}`} />
          </button>
          <div className="relative">
            <button className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`} title="Notifications">
              <Bell className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-black'}`} />
            </button>
            <div className="absolute -top-1 -right-1 w-5 h-5 p-2 bg-red-700 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-medium p-2">9+</span>
            </div>
          </div>
          
          <button 
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`} 
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              <Sun className="w-6 h-6 " />
            ) : (
              <Moon className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>
        
        <button className={`flex items-center gap-2 px-3 py-1.5 border rounded-full transition-colors ml-4 ${isDarkMode ? 'border-gray-600 hover:bg-gray-800 hover:border-gray-500 text-white' : 'border-gray-300 hover:bg-blue-50 hover:border-blue-300 text-blue-600'}`}>
          <User className="w-5 h-5" />
          <span className="font-medium">Sign in</span>
        </button>
      </div>
    </header>
  )
}