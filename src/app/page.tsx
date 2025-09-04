'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import CategoryTabs from '@/components/CategoryTabs'
import VideoCard from '@/components/VideoCard'
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext'

const mockVideos = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Rick Astley - Never Gonna Give You Up (Official Video)',
    channel: 'Rick Astley',
    views: '1.4B views',
    timestamp: '15 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=1',
    avatar: 'https://picsum.photos/68/68?random=11',
    duration: '3:33'
  },
  {
    id: 'L_jWHffIx5E',
    title: 'Smash Mouth - All Star (Official Music Video)',
    channel: 'Smash Mouth',
    views: '897M views',
    timestamp: '14 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=2',
    avatar: 'https://picsum.photos/68/68?random=12',
    duration: '3:21'
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'Despacito',
    channel: 'Luis Fonsi',
    views: '8.2B views',
    timestamp: '6 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=3',
    avatar: 'https://picsum.photos/68/68?random=13',
    duration: '4:42'
  },
  {
    id: 'fJ9rUzIMcZQ',
    title: 'Queen – Bohemian Rhapsody (Official Video Remastered)',
    channel: 'Queen Official',
    views: '1.9B views',
    timestamp: '13 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=4',
    avatar: 'https://picsum.photos/68/68?random=14',
    duration: '5:55'
  },
  {
    id: '9bZkp7q19f0',
    title: 'PSY - GANGNAM STYLE(강남스타일) M/V',
    channel: 'officialpsy',
    views: '4.8B views',
    timestamp: '11 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=5',
    avatar: 'https://picsum.photos/68/68?random=15',
    duration: '4:13'
  },
  {
    id: 'JGwWNGJdvx8',
    title: 'Ed Sheeran - Shape of You (Official Music Video)',
    channel: 'Ed Sheeran',
    views: '6.1B views',
    timestamp: '7 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=6',
    avatar: 'https://picsum.photos/68/68?random=16',
    duration: '4:24'
  },
  {
    id: 'YQHsXMglC9A',
    title: 'Adele - Hello (Official Music Video)',
    channel: 'Adele',
    views: '3.4B views',
    timestamp: '8 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=7',
    avatar: 'https://picsum.photos/68/68?random=17',
    duration: '6:07'
  },
  {
    id: 'hT_nvWreIhg',
    title: 'Charlie Bit My Finger - Again !',
    channel: 'HDCYT',
    views: '883M views',
    timestamp: '16 years ago',
    thumbnail: 'https://picsum.photos/640/360?random=8',
    avatar: 'https://picsum.photos/68/68?random=18',
    duration: '0:56'
  }
]

function HomeContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { isDarkMode } = useTheme()

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className={`h-screen flex flex-col ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <Header onMenuClick={toggleSidebar} />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className="flex-1 overflow-y-auto">
          <CategoryTabs />
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mockVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <ThemeProvider>
      <HomeContent />
    </ThemeProvider>
  )
}