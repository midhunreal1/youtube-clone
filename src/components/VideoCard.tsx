'use client'

import { MoreVertical } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTheme } from '@/contexts/ThemeContext'
import { useState } from 'react'

interface VideoCardProps {
  video: {
    id: string
    title: string
    channel: string
    views: string
    timestamp: string
    thumbnail: string
    avatar: string
    duration: string
  }
}

export default function VideoCard({ video }: VideoCardProps) {
  const router = useRouter()
  const { isDarkMode } = useTheme()
  const [imageError, setImageError] = useState(false)
  const [avatarError, setAvatarError] = useState(false)

  const handleVideoClick = () => {
    router.push(`/watch?v=${video.id}`)
  }

  return (
    <div className={`w-full cursor-pointer group ${isDarkMode ? 'bg-black' : 'bg-white'}`} onClick={handleVideoClick}>
      <div className="relative">
        {imageError ? (
          <div className="w-full aspect-video bg-gray-300 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>No Image</span>
          </div>
        ) : (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full aspect-video object-cover rounded-lg"
            onError={() => setImageError(true)}
          />
        )}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
          {video.duration}
        </div>
      </div>
      
      <div className="flex gap-3 mt-3">
        {avatarError ? (
          <div className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center ${isDarkMode ? 'bg-gray-700' : 'bg-gray-300'}`}>
            <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>U</span>
          </div>
        ) : (
          <img
            src={video.avatar}
            alt={video.channel}
            className="w-9 h-9 rounded-full flex-shrink-0"
            onError={() => setAvatarError(true)}
          />
        )}
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium text-sm line-clamp-2 mb-1  ${isDarkMode ? 'text-white' : 'text-black'}`}>
            {video.title}
          </h3>
          <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <div className={`cursor-pointer ${isDarkMode ? 'hover:text-white' : 'hover:text-black'}`}>
              {video.channel}
            </div>
            <div className="flex items-center gap-1">
              <span>{video.views}</span>
              <span>•</span>
              <span>{video.timestamp}</span>
            </div>
          </div>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical className={`w-5 h-5 cursor-pointer rounded p-0.5 ${isDarkMode ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'}`} />
        </div>
      </div>
    </div>
  )
}