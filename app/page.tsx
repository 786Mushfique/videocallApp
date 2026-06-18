// 'use client'

// import { useState } from 'react'
// import { useSearchParams } from 'next/navigation'
// import { ZegoCall } from '@/components/ZegoCall'

// export default function Page() {
//   const searchParams = useSearchParams()
//   const roomIdParam = searchParams.get('roomId')

//   const [roomId, setRoomId] = useState(roomIdParam || '')
//   const [userName, setUserName] = useState('')
//   const [isJoining, setIsJoining] = useState(false)
//   const [inCall, setInCall] = useState(!!roomIdParam)

//   const handleJoinRoom = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!roomId.trim()) {
//       alert('Please enter a room ID')
//       return
//     }

//     if (!userName.trim()) {
//       alert('Please enter your name')
//       return
//     }

//     setIsJoining(true)
//     setInCall(true)
//   }

//   if (inCall && roomId && userName) {
//     const userId = Math.random().toString(36).substring(7)
//     return (
//       <ZegoCall roomId={roomId} userName={userName} userId={userId} />
//     )
//   }

//   return (
//     <div className="min-h-screen bg-background flex items-center justify-center p-4">
//       <div className="w-full max-w-md bg-card rounded-2xl border border-border shadow-lg p-8">
//         <div className="mb-8">
//           <h1 className="text-2xl font-bold text-foreground mb-2">Video Call</h1>
//           <p className="text-muted-foreground text-sm">Join a room and start calling</p>
//         </div>

//         <form onSubmit={handleJoinRoom} className="space-y-4">
//           <div>
//             <label htmlFor="roomId" className="block text-sm font-medium text-foreground mb-2">
//               Room ID
//             </label>
//             <input
//               id="roomId"
//               type="text"
//               placeholder="Enter room ID"
//               value={roomId}
//               onChange={(e) => setRoomId(e.target.value)}
//               className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
//               disabled={isJoining}
//             />
//           </div>

//           <div>
//             <label htmlFor="userName" className="block text-sm font-medium text-foreground mb-2">
//               Username
//             </label>
//             <input
//               id="userName"
//               type="text"
//               placeholder="Enter your name"
//               value={userName}
//               onChange={(e) => setUserName(e.target.value)}
//               className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
//               disabled={isJoining}
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={isJoining || !roomId.trim() || !userName.trim()}
//             className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
//           >
//             {isJoining ? 'Joining...' : 'Join Room'}
//           </button>
//         </form>
//       </div>
//     </div>
//   )
// }


'use client'

import { Suspense, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { ZegoCall } from '@/components/ZegoCall'

function HomePage() {
  const searchParams = useSearchParams()
  const roomIdParam = searchParams.get('roomId')

  const [roomId, setRoomId] = useState(roomIdParam || '')
  const [userName, setUserName] = useState('')
  const [isJoining, setIsJoining] = useState(false)
  const [inCall, setInCall] = useState(!!roomIdParam)

  const handleJoinRoom = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!roomId.trim()) {
      alert('Please enter a room ID')
      return
    }

    if (!userName.trim()) {
      alert('Please enter your name')
      return
    }

    setIsJoining(true)
    setInCall(true)
  }

  if (inCall && roomId && userName) {
    const userId = Math.random().toString(36).substring(7)

    return (
      <ZegoCall
        roomId={roomId}
        userName={userName}
        userId={userId}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-card rounded-2xl border border-border shadow-lg p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Video Call
          </h1>
          <p className="text-muted-foreground text-sm">
            Join a room and start calling
          </p>
        </div>

        <form onSubmit={handleJoinRoom} className="space-y-4">
          <div>
            <label
              htmlFor="roomId"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Room ID
            </label>

            <input
              id="roomId"
              type="text"
              placeholder="Enter room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              disabled={isJoining}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <div>
            <label
              htmlFor="userName"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Username
            </label>

            <input
              id="userName"
              type="text"
              placeholder="Enter your name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              disabled={isJoining}
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={isJoining || !roomId.trim() || !userName.trim()}
            className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground"
          >
            {isJoining ? 'Joining...' : 'Join Room'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePage />
    </Suspense>
  )
}