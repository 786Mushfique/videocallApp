'use client'

import { useEffect, useRef, useState } from 'react'

interface ZegoCallProps {
  roomId: string
  userName: string
  userId: string
}

export function ZegoCall({ roomId, userName, userId }: ZegoCallProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initializeCall = async () => {
      try {
        if (!containerRef.current) return

        // Import ZegoUIKitPrebuilt dynamically
        const { ZegoUIKitPrebuilt } = await import(
          '@zegocloud/zego-uikit-prebuilt'
        )

        const appId = parseInt(process.env.NEXT_PUBLIC_ZEGO_APP_ID || '0')
        const serverSecret = process.env.NEXT_PUBLIC_ZEGO_SERVER_SECRET || ''

        if (!appId) {
          throw new Error('ZEGO_APP_ID is not configured')
        }

        if (!serverSecret) {
          throw new Error('Server secret is not configured')
        }

        // Generate token using Zego's built-in method
        const token = ZegoUIKitPrebuilt.generateKitTokenForTest(
          appId,
          serverSecret,
          roomId,
          userId,
          userName
        )

        // Create instance of ZegoUIKitPrebuilt with token
        const instance = ZegoUIKitPrebuilt.create(token)
        
        // Join the room with proper configuration
        instance.joinRoom({
          container: containerRef.current,
          // roomID: roomId,
          scenario: {
            mode: ZegoUIKitPrebuilt.GroupCall,
          },
          sharedLinks: [
            {
              name: 'Copy link',
              url:
                window.location.protocol +
                '//' +
                window.location.host +
                window.location.pathname +
                '?roomId=' +
                roomId,
            },
          ],
          maxUsers: 128,
          layout: 'Auto',
          showPreJoinView: false,
          onJoinRoom: () => {
            console.log('[v0] User joined room:', roomId)
            setIsLoading(false)
          },
          onLeaveRoom: () => {
            console.log('[v0] User left room')
            window.location.href = '/'
          },
        })
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Failed to initialize call'
        console.error('[v0] Call initialization error:', errorMessage)
        setError(errorMessage)
        setIsLoading(false)
      }
    }

    initializeCall()
  }, [roomId, userName, userId])

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="max-w-md rounded-lg bg-card p-8 text-center">
          <h2 className="mb-4 text-xl font-bold text-foreground">
            Error Starting Call
          </h2>
          <p className="mb-6 text-muted-foreground">{error}</p>
          <a
            href="/"
            className="inline-block rounded-lg bg-primary px-6 py-2 font-medium text-primary-foreground hover:opacity-90"
          >
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-full bg-background">
      {isLoading && (
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <div className="mb-4 inline-block">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
            </div>
            <p className="text-muted-foreground">Initializing call...</p>
          </div>
        </div>
      )}
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
