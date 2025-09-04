'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, Suspense } from 'react'
import Header from '@/components/Header'
import SidebarOverlay from '@/components/SidebarOverlay'
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext'
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, CheckCircle, Flag, Scissors, Plus } from 'lucide-react'

function WatchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const videoId = searchParams.get('v')
  const [showMore, setShowMore] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { isDarkMode } = useTheme()

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  if (!videoId) {
    return <div>Video not found</div>
  }

  // Mock video data - in real app this would come from API
  const videoData = {
    id: videoId,
    title: getVideoTitle(videoId),
    channel: getChannelName(videoId),
    channelVerified: true,
    subscribers: getSubscriberCount(videoId),
    views: getViewCount(videoId),
    timestamp: getUploadDate(videoId),
    likes: getLikeCount(videoId),
    description: getVideoDescription(videoId),
    avatar: getChannelAvatar(videoId),
    tags: ['music', 'pop', 'official', 'video']
  }

  // Helper functions to get video metadata based on video ID
  function getVideoTitle(id: string) {
    const titles: { [key: string]: string } = {
      'dQw4w9WgXcQ': 'Rick Astley - Never Gonna Give You Up (Official Video)',
      'kJQP7kiw5Fk': 'Luis Fonsi - Despacito ft. Daddy Yankee',
      'fJ9rUzIMcZQ': 'Queen – Bohemian Rhapsody (Official Video Remastered)',
      'L_jWHffIx5E': 'Smash Mouth - All Star (Official Music Video)',
      '9bZkp7q19f0': 'PSY - GANGNAM STYLE(강남스타일) M/V',
      'JGwWNGJdvx8': 'Ed Sheeran - Shape of You (Official Music Video)',
      'YQHsXMglC9A': 'Adele - Hello (Official Music Video)',
      'hT_nvWreIhg': 'Charlie Bit My Finger - Again !'
    }
    return titles[id] || 'Sample Video Title - YouTube Clone Demo'
  }

  function getChannelName(id: string) {
    const channels: { [key: string]: string } = {
      'dQw4w9WgXcQ': 'Rick Astley',
      'kJQP7kiw5Fk': 'Luis Fonsi',
      'fJ9rUzIMcZQ': 'Queen Official',
      'L_jWHffIx5E': 'Smash Mouth',
      '9bZkp7q19f0': 'officialpsy',
      'JGwWNGJdvx8': 'Ed Sheeran',
      'YQHsXMglC9A': 'Adele',
      'hT_nvWreIhg': 'HDCYT'
    }
    return channels[id] || 'Demo Channel'
  }

  function getSubscriberCount(id: string) {
    const subscribers: { [key: string]: string } = {
      'dQw4w9WgXcQ': '2.9M',
      'kJQP7kiw5Fk': '65.4M',
      'fJ9rUzIMcZQ': '8.5M',
      'L_jWHffIx5E': '3.2M',
      '9bZkp7q19f0': '18.1M',
      'JGwWNGJdvx8': '53.8M',
      'YQHsXMglC9A': '29.3M',
      'hT_nvWreIhg': '1.8M'
    }
    return subscribers[id] || '1.2M'
  }

  function getViewCount(id: string) {
    const views: { [key: string]: string } = {
      'dQw4w9WgXcQ': '1,400,547,291',
      'kJQP7kiw5Fk': '8,200,123,456',
      'fJ9rUzIMcZQ': '1,900,234,567',
      'L_jWHffIx5E': '897,345,678',
      '9bZkp7q19f0': '4,800,456,789',
      'JGwWNGJdvx8': '6,100,567,890',
      'YQHsXMglC9A': '3,400,678,901',
      'hT_nvWreIhg': '883,789,012'
    }
    return views[id] || '1,234,567'
  }

  function getUploadDate(id: string) {
    const dates: { [key: string]: string } = {
      'dQw4w9WgXcQ': 'Oct 25, 2009',
      'kJQP7kiw5Fk': 'Jan 12, 2017',
      'fJ9rUzIMcZQ': 'Aug 1, 2008',
      'L_jWHffIx5E': 'Oct 23, 2009',
      '9bZkp7q19f0': 'Jul 15, 2012',
      'JGwWNGJdvx8': 'Jan 30, 2017',
      'YQHsXMglC9A': 'Oct 22, 2015',
      'hT_nvWreIhg': 'May 22, 2007'
    }
    return dates[id] || '2 days ago'
  }

  function getLikeCount(id: string) {
    const likes: { [key: string]: string } = {
      'dQw4w9WgXcQ': '16M',
      'kJQP7kiw5Fk': '54M',
      'fJ9rUzIMcZQ': '22M',
      'L_jWHffIx5E': '8.2M',
      '9bZkp7q19f0': '28M',
      'JGwWNGJdvx8': '36M',
      'YQHsXMglC9A': '18M',
      'hT_nvWreIhg': '2.1M'
    }
    return likes[id] || '45K'
  }

  function getVideoDescription(id: string) {
    const descriptions: { [key: string]: string } = {
      'dQw4w9WgXcQ': `The official video for "Never Gonna Give You Up" by Rick Astley.

"Never Gonna Give You Up" was a global smash on its release in July 1987, topping the charts in 25 countries including Rick's native UK and the US Billboard Hot 100.  It also won the Brit Award for Best single in 1988. Stock Aitken and Waterman wrote and produced the track which was the lead-off single and lead track from Rick's debut LP "Whenever You Need Somebody". 

The album was itself a UK number one and would go on to sell over 15 million copies worldwide.

The legendary video was directed by Simon West – who later went on to make Hollywood blockbusters such as Con Air, Lara Croft – Tomb Raider and The Expendables 2.  The video passed the 1 billion view milestone on 28 July 2021.`,
      
      'kJQP7kiw5Fk': `"Despacito" by Luis Fonsi featuring Daddy Yankee.

Listen to Luis Fonsi:
Spotify: https://open.spotify.com/artist/4V8Sr092TqfHkfAA5fXXqG
Apple Music: https://music.apple.com/artist/luis-fonsi/119606352  
Amazon Music: https://music.amazon.com/artists/B000QKBCGS/luis-fonsi

Follow Luis Fonsi:
Facebook: https://www.facebook.com/LuisFonsi
Twitter: https://twitter.com/LuisFonsi
Instagram: https://www.instagram.com/luisfonsi/
Website: https://www.luisfonsi.com/

Credits:
Director: Carlos Pérez
Producers: Carlos Pérez, Nuno Gomes`,
      
      'fJ9rUzIMcZQ': `Taken from Queen's 1975 album "A Night at the Opera".

Queen - Bohemian Rhapsody (Official Video)

Subscribe to the official Queen channel Here https://www.youtube.com/user/QueenOfficial

Taken from A Night At The Opera, 1975.

Queen – Bohemian Rhapsody (Official Video)
Click here to buy the DVD with this video at the Official Queen Store:
http://www.queenonlinestore.com
The official 'Bohemian Rhapsody' music video in high definition.

Song Details:
Release Date: October 31, 1975
Genre: Progressive rock, opera rock
Length: 5:55
Label: EMI, Elektra
Songwriters: Freddie Mercury`
    }
    
    return descriptions[id] || `This is a demo video player interface similar to YouTube. 

In a real implementation, this would:
- Embed actual YouTube videos using YouTube API
- Display real video metadata  
- Show actual comments
- Include related videos sidebar
- Support video playback controls

Lorem ipsum dolor sit amet, consectetur adipiscing elit.`
  }

  function getChannelAvatar(id: string) {
    const avatars: { [key: string]: string } = {
      'dQw4w9WgXcQ': 'https://picsum.photos/68/68?random=21',
      'kJQP7kiw5Fk': 'https://picsum.photos/68/68?random=22',
      'fJ9rUzIMcZQ': 'https://picsum.photos/68/68?random=23',
      'L_jWHffIx5E': 'https://picsum.photos/68/68?random=24',
      '9bZkp7q19f0': 'https://picsum.photos/68/68?random=25',
      'JGwWNGJdvx8': 'https://picsum.photos/68/68?random=26',
      'YQHsXMglC9A': 'https://picsum.photos/68/68?random=27',
      'hT_nvWreIhg': 'https://picsum.photos/68/68?random=28'
    }
    return avatars[id] || 'https://picsum.photos/40/40?random=29'
  }

  const relatedVideos = [
    {
      id: 'dQw4w9WgXcQ',
      title: 'Rick Astley - Never Gonna Give You Up',
      channel: 'Rick Astley',
      views: '1.4B views',
      timestamp: '15 years ago',
      thumbnail: 'https://picsum.photos/320/180?random=31',
      duration: '3:33'
    },
    {
      id: 'kJQP7kiw5Fk',
      title: 'Despacito',
      channel: 'Luis Fonsi',
      views: '8.2B views',
      timestamp: '6 years ago',
      thumbnail: 'https://picsum.photos/320/180?random=32',
      duration: '4:42'
    },
    {
      id: 'fJ9rUzIMcZQ',
      title: 'Queen – Bohemian Rhapsody',
      channel: 'Queen Official',
      views: '1.9B views',
      timestamp: '13 years ago',
      thumbnail: 'https://picsum.photos/320/180?random=33',
      duration: '5:55'
    }
  ]

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <Header onMenuClick={toggleSidebar} />
      <SidebarOverlay isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex gap-6 p-6 max-w-[1800px] mx-auto flex-1 overflow-y-auto">
        {/* Main Video Section */}
        <div className="flex-1">
          {/* Video Player */}
          <div className="bg-black aspect-video rounded-lg mb-4 flex items-center justify-center relative">
            {/* YouTube Embed */}
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="rounded-lg"
            ></iframe>
          </div>

          {/* Video Info */}
          <div className="space-y-4">
            <h1 className={`text-xl font-semibold leading-tight ${isDarkMode ? 'text-white' : 'text-black'}`}>{videoData.title}</h1>
            
            {/* View count and upload date */}
            <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>
              <span className="font-medium">{videoData.views} views</span>
              <span>•</span>
              <span>{videoData.timestamp}</span>
              <div className="flex gap-1 ml-4">
                {videoData.tags.map((tag) => (
                  <span key={tag} className={`px-2 py-1 rounded-full text-xs cursor-pointer transition-colors ${isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-black hover:bg-gray-200'}`}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Channel and Actions */}
            <div className={`flex items-start justify-between rounded-xl p-4 border ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center gap-3">
                <img
                  src={videoData.avatar}
                  alt={videoData.channel}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>{videoData.channel}</span>
                    {videoData.channelVerified && (
                      <CheckCircle className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-black'}`} fill="currentColor" />
                    )}
                  </div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-black'}`}>{videoData.subscribers} subscribers</div>
                </div>
                <button className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ml-4 ${isDarkMode ? 'bg-white text-black hover:bg-gray-200' : 'bg-gray-900 text-white hover:bg-gray-800'}`}>
                  Subscribe
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className={`flex items-center rounded-full overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
                  <button className={`flex items-center gap-2 px-4 py-2.5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                    <ThumbsUp className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>{videoData.likes}</span>
                  </button>
                  <div className={`w-px h-6 ${isDarkMode ? 'bg-gray-600' : 'bg-gray-300'}`}></div>
                  <button className={`flex items-center gap-2 px-4 py-2.5 transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}>
                    <ThumbsDown className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                  </button>
                </div>
                
                <button className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <Share className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Share</span>
                </button>
                
                <button className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <Scissors className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Clip</span>
                </button>
                
                <button className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <Plus className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>Save</span>
                </button>
                
                <button className={`p-2.5 rounded-full transition-colors ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}>
                  <MoreHorizontal className={`w-5 h-5 ${isDarkMode ? 'text-white' : 'text-black'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className={`rounded-xl p-4 mt-4 ${isDarkMode ? 'bg-black' : 'bg-gray-100'}`}>
            <div className="text-sm">
              {showMore ? (
                <div className="space-y-3">
                  {videoData.description.split('\n').map((line, index) => (
                    <p key={index} className={`leading-relaxed ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                      {line.startsWith('http') ? (
                        <a href={line} className={`break-all ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`} target="_blank" rel="noopener noreferrer">
                          {line}
                        </a>
                      ) : (
                        line
                      )}
                    </p>
                  ))}
                  <button 
                    onClick={() => setShowMore(false)}
                    className={`font-medium transition-colors ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'}`}
                  >
                    Show less
                  </button>
                </div>
              ) : (
                <div>
                  <p className={`leading-relaxed mb-2 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                    {videoData.description.split('\n')[0]}
                    {videoData.description.length > 100 ? '...' : ''}
                  </p>
                  {videoData.description.length > 100 && (
                    <button 
                      onClick={() => setShowMore(true)}
                      className={`font-medium transition-colors ${isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-black'}`}
                    >
                      Show more
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Comments Section */}
          <div className={`rounded-xl p-6 mt-6 border ${isDarkMode ? 'bg-black border-gray-700' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center gap-4 mb-4">
              <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>1,234 Comments</span>
            </div>
            
            <div className="flex gap-3 mb-6">
              <img
                src="https://picsum.photos/32/32?random=41"
                alt="Your avatar"
                className="w-8 h-8 rounded-full"
              />
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  className={`w-full border-b pb-1 focus:outline-none ${isDarkMode ? 'bg-transparent text-white placeholder-gray-400 border-gray-600 focus:border-gray-400' : 'bg-transparent text-black placeholder-gray-500 border-gray-300 focus:border-gray-500'}`}
                />
              </div>
            </div>

            {/* Sample Comments */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-3 mb-4">
                <img
                  src={`https://picsum.photos/32/32?random=${40 + i}`}
                  alt="Commenter"
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-black'}`}>@user{i}</span>
                    <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-black'}`}>{i} day{i > 1 ? 's' : ''} ago</span>
                  </div>
                  <p className={`text-sm ${isDarkMode ? 'text-white' : 'text-black'}`}>This is a sample comment for demo purposes. Great video!</p>
                  <div className="flex items-center gap-4 mt-2">
                    <button className={`flex items-center gap-1 text-xs transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-black hover:text-gray-800'}`}>
                      <ThumbsUp className="w-3 h-3" />
                      <span>{Math.floor(Math.random() * 100)}</span>
                    </button>
                    <button className={`flex items-center gap-1 text-xs transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-black hover:text-gray-800'}`}>
                      <ThumbsDown className="w-3 h-3" />
                    </button>
                    <button className={`text-xs transition-colors ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-black hover:text-gray-800'}`}>Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar - Related Videos */}
        <div className="w-[400px]">
          <div className="space-y-2">
            {relatedVideos.map((video) => (
              <div 
                key={video.id} 
                className={`flex gap-2 p-2 rounded cursor-pointer transition-colors ${isDarkMode ? 'bg-black hover:bg-gray-800' : 'bg-white hover:bg-gray-100'}`}
                onClick={() => router.push(`/watch?v=${video.id}`)}
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-40 h-24 object-cover rounded"
                  />
                  <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium line-clamp-2 mb-1 ${isDarkMode ? 'text-white' : 'text-black'}`}>{video.title}</h3>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-black'}`}>
                    <div>{video.channel}</div>
                    <div>{video.views} • {video.timestamp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Watch() {
  return (
    <ThemeProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <WatchContent />
      </Suspense>
    </ThemeProvider>
  )
}