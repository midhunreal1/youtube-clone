'use client'

import { Home, Compass, PlaySquare, Clock, ThumbsUp, Download, User, History, Film, Gamepad2, Lightbulb, Music, Trophy, Settings, Flag, HelpCircle, MessageSquare, Youtube, TrendingUp, Radio, Newspaper, Podcast } from 'lucide-react'
import { useRouter, usePathname } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'

interface SidebarProps {
  isOpen: boolean
}

export default function Sidebar({ isOpen }: SidebarProps) {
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
    }
  }

  if (!isOpen) {
    return (
      <aside className={`w-20 border-r flex flex-col items-center py-4 gap-6 sticky top-16 h-screen ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
        {menuItems.slice(0, 4).map((item, index) => (
          <div 
            key={index} 
            onClick={() => handleNavigation(item.path)}
            className={`flex flex-col items-center gap-1 cursor-pointer p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} ${
              item.active ? (isDarkMode ? 'bg-gray-800 font-medium' : 'bg-gray-100 font-medium') : ''
            }`}
          >
            <item.icon className={`w-6 h-6 ${item.active ? 'text-red-600' : (isDarkMode ? 'text-white' : 'text-gray-700')}`} />
            <span className={`text-xs ${isDarkMode ? 'text-white' : 'text-black'}`}>{item.label}</span>
          </div>
        ))}
      </aside>
    )
  }

  return (
    <aside className={`w-64 border-r h-full sticky top-16 scrollbar-hover ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
      <nav className="p-3">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleNavigation(item.path)}
              className={`flex items-center gap-6 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} ${
                item.active ? `${isDarkMode ? '' : 'bg-red-50'} font-medium border-r-4 border-red-600` : ''
              }`}
            >
              <item.icon className={`w-6 h-6 ${item.active ? 'text-red-600' : (isDarkMode ? 'text-white' : 'text-gray-700')}`} />
              <span className={item.active ? 'text-red-600' : (isDarkMode ? 'text-white' : 'text-black')}>{item.label}</span>
            </div>
          ))}
        </div>

        <hr className={`my-3 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

        <div className="space-y-1">
          <div className={`px-3 py-2 text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>Library</div>
          {libraryItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
              <span className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{item.label}</span>
            </div>
          ))}
        </div>

        <hr className={`my-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

        <div className="space-y-1">
          <div className={`px-3 py-2 text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>Explore</div>
          {exploreItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
              <span className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{item.label}</span>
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
              className={`flex items-center gap-6 px-3 py-2 rounded-lg cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
            >
              <item.icon className={`w-6 h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`} />
              <span className={`${isDarkMode ? 'text-white' : 'text-black'}`}>{item.label}</span>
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
    </aside>
  )
}