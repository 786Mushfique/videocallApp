# Zego Video Call Application

A modern, real-time video calling application built with Next.js and Zego Cloud. Connect with anyone, anywhere, anytime with HD video and audio.

## Features

- **HD Video & Audio**: Crystal clear communication with high-quality video and audio streaming
- **Secure & Private**: End-to-end encrypted calls for your privacy
- **Multi-party Calls**: Host up to 128 participants in a single call
- **Easy Room Management**: Create or join rooms with simple alphanumeric IDs
- **Modern UI**: Clean, responsive interface with dark theme optimized for video calls
- **Token-based Security**: Server-side token generation for secure authentication

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Video SDK**: Zego Cloud UIKit Prebuilt
- **Styling**: Tailwind CSS v4 with custom dark theme
- **Backend**: Next.js Server Actions and API Routes
- **Authentication**: Zego Cloud Token-based authentication

## Prerequisites

- Node.js 18+ and pnpm (or npm/yarn)
- Zego Cloud Account with:
  - App ID: `1712502324`
  - Server Secret: `65b6f9eaa70fad30a1c5f6e92598d718`

## Installation

1. **Install Dependencies**
   ```bash
   pnpm install
   ```

2. **Set Environment Variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_ZEGO_APP_ID=1712502324
   ZEGO_SERVER_SECRET=65b6f9eaa70fad30a1c5f6e92598d718
   ```

3. **Start Development Server**
   ```bash
   pnpm dev
   ```

4. **Open in Browser**
   
   Navigate to `http://localhost:3000`

## Usage

### Joining a Call

1. **Enter Room ID**: Any alphanumeric string (e.g., "team-meeting-001")
2. **Enter Display Name**: Your name to show to other participants
3. **User ID** (Optional): Leave empty for auto-generated ID
4. **Click "Join Room"**: Enter the video call

### Sharing a Room

Once in a call, you can share the room link with others. The link includes the room ID, making it easy for others to join the same call.

### Call Controls

- **Mute/Unmute**: Toggle microphone
- **Camera On/Off**: Toggle video
- **Share Screen**: Share your screen with participants
- **Leave**: Exit the call

## Project Structure

```
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page with room join form
│   ├── globals.css          # Global styles and design tokens
│   └── api/
│       └── generate-token/  # Token generation endpoint
├── components/
│   └── ZegoCall.tsx         # Zego video call component
└── public/                  # Static assets
```

## API Reference

### POST `/api/generate-token`

Generates a secure token for Zego Cloud authentication.

**Request Body:**
```json
{
  "userId": "unique-user-id",
  "roomId": "room-identifier",
  "userName": "Display Name"
}
```

**Response:**
```json
{
  "token": "generated-jwt-token",
  "userId": "unique-user-id",
  "roomId": "room-identifier",
  "userName": "Display Name"
}
```

## Design System

The application uses a modern dark theme with the following color palette:

- **Background**: `#0f0f0f` (Deep black)
- **Primary**: `#3b82f6` (Blue)
- **Accent**: `#0ea5e9` (Cyan)
- **Card**: `#1a1a1a` (Dark gray)
- **Foreground**: `#ffffff` (White)

### Typography

- **Fonts**: Geist Sans (body), Geist Mono (code)
- **Spacing Scale**: Tailwind's default 4px-based scale
- **Radius**: 0.625rem default, with lg/xl/2xl variants

## Security Considerations

- **Server-side Token Generation**: All tokens are generated on the server to prevent exposure of the secret
- **Encrypted Communications**: Zego Cloud handles end-to-end encryption
- **No Token Exposure**: Server secrets are never sent to the client
- **Environment Variables**: Sensitive credentials stored in `.env.local`

## Performance

- **Optimized for Video**: No unnecessary animations or heavy computations
- **Dark Theme**: Reduces eye strain during extended calls
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Code Splitting**: Components are lazy-loaded when needed

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel Settings:
   - `NEXT_PUBLIC_ZEGO_APP_ID`
   - `ZEGO_SERVER_SECRET`
4. Deploy!

```bash
vercel deploy
```

### Environment Variables for Production

Make sure these are set in your deployment platform:
- `NEXT_PUBLIC_ZEGO_APP_ID`: Public (can be exposed)
- `ZEGO_SERVER_SECRET`: Private (must be kept secret)

## Troubleshooting

### "ZEGO_APP_ID is not configured"

**Solution**: Ensure `NEXT_PUBLIC_ZEGO_APP_ID` is set in `.env.local`

### "Failed to generate token"

**Solution**: Check that `ZEGO_SERVER_SECRET` is correct in `.env.local`

### Video/Audio not working

1. Check browser permissions (camera/microphone)
2. Ensure your device has working camera and microphone
3. Try a different browser
4. Check your internet connection

### Call connection issues

1. Verify Zego Cloud credentials are correct
2. Check if your firewall allows WebRTC connections
3. Test your network connection

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License.

## Support

For issues with Zego Cloud, visit [Zego Cloud Documentation](https://docs.zegocloud.com)

For Next.js support, visit [Next.js Documentation](https://nextjs.org/docs)

## Powered By

- [Zego Cloud](https://zegocloud.com) - Real-time communication platform
- [Next.js](https://nextjs.org) - React framework
- [Vercel](https://vercel.com) - Deployment platform
