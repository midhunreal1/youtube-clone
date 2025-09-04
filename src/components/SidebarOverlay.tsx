'use client'

import { Home, Compass, PlaySquare, Clock, ThumbsUp, Download, User, History, Film, Gamepad2, Lightbulb, Music, Trophy, Settings, Flag, HelpCircle, MessageSquare, TrendingUp, Radio, Newspaper, Podcast, X } from 'lucide-react'
import { useRouter, usePathname } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'

interface SidebarOverlayProps {
  isOpen: boolean
  onClose: () => void
}

export default function SidebarOverlay({ isOpen, onClose }: SidebarOverlayProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { isDarkMode } = useTheme()

  const menuItems = [
    { icon: Home, label: 'Home', path: '/', active: pathname === '/' },
    { icon: TrendingUp, label: 'Trending', path: '/trending' },
    { icon: PlaySquare, label: 'Shorts', path: '/shorts' },
    { icon: Radio, label: 'Subscriptions', path: '/subscriptions' },
  ]

  const libraryItems = [
    { icon: User, label: 'Your channel' },
    { icon: History, label: 'History' },
    { icon: PlaySquare, label: 'Your videos' },
    { icon: Clock, label: 'Watch later' },
    { icon: ThumbsUp, label: 'Liked videos' },
    { icon: Download, label: 'Downloads' },
  ]

  const exploreItems = [
    { icon: Music, label: 'Music' },
    { icon: Film, label: 'Movies & TV' },
    { icon: Radio, label: 'Live' },
    { icon: Gamepad2, label: 'Gaming' },
    { icon: Newspaper, label: 'News' },
    { icon: Trophy, label: 'Sports' },
    { icon: Lightbulb, label: 'Learning' },
    { icon: Podcast, label: 'Podcasts' },
  ]

  const handleNavigation = (path?: string) => {
    if (path) {
      router.push(path)
      onClose()
    }
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } ${isDarkMode ? 'bg-black' : 'bg-white'} shadow-lg scrollbar-hover`}>
        
   

        <nav className="p-3">
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <div
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`flex items-center gap-6 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                  item.active 
                    ? `${isDarkMode ? 'bg-gray-900 text-red-500' : 'bg-red-50 text-red-600'} font-medium border-r-4 border-red-600` 
                    : `hover:bg-gray-100 dark:hover:bg-gray-800 ${isDarkMode ? 'text-white' : 'text-black'}`
                }`}
              >
                <item.icon className={`w-6 h-6 ${item.active ? 'text-red-600' : (isDarkMode ? 'text-white' : 'text-gray-700')}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <hr className={`my-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

          <div className="space-y-1">
            <div className={`px-3 py-2 text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>Library</div>
            {libraryItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}
              >
                <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <hr className={`my-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

          <div className="space-y-1">
            <div className={`px-3 py-2 text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>Explore</div>
            {exploreItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}
              >
                <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <hr className={`my-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

          <div className="space-y-1">
            {[
              { icon: Settings, label: 'Settings' },
              { icon: Flag, label: 'Report history' },
              { icon: HelpCircle, label: 'Help' },
              { icon: MessageSquare, label: 'Send feedback' },
            ].map((item, index) => (
              <div
                key={index}
                className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}
              >
                <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 px-3">
            <div className={`text-xs space-y-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <p>About Press Copyright</p>
              <p>Contact us Creators</p>
              <p>Advertise Developers</p>
              <br />
              <p>Terms Privacy Policy & Safety</p>
              <p>How YouTube works</p>
              <p>Test new features</p>
              <br />
              <p className={isDarkMode ? 'text-gray-500' : 'text-gray-400'}>© 2025 YouTube Clone</p>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}