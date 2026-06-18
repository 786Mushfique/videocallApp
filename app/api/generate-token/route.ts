import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const { userId, roomId } = await request.json()

    if (!userId || !roomId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const appId = parseInt(process.env.NEXT_PUBLIC_ZEGO_APP_ID || '0')
    const serverSecret = process.env.ZEGO_SERVER_SECRET || ''

    if (!appId || !serverSecret) {
      return NextResponse.json(
        { error: 'Missing server configuration' },
        { status: 500 }
      )
    }

    // Generate Zego token using HMAC-SHA256
    const effectiveTimeInSeconds = 3600 // 1 hour
    const currentTime = Math.floor(Date.now() / 1000)
    const nonce = Math.floor(Math.random() * 2147483647)

    const payload = {
      app_id: appId,
      user_id: userId,
      nonce: nonce,
      ctime: currentTime,
      expire: currentTime + effectiveTimeInSeconds,
      payload: '',
    }

    // Create the payload string for HMAC
    const payloadString = JSON.stringify(payload)
    
    // Generate HMAC signature
    const signature = crypto
      .createHmac('sha256', serverSecret)
      .update(payloadString)
      .digest('hex')

    // Combine payload and signature
    const tokenPayload = {
      ...payload,
      signature: signature,
    }

    // Encode as base64
    const token = Buffer.from(JSON.stringify(tokenPayload)).toString('base64')

    return NextResponse.json({
      code: 0,
      message: 'success',
      data: {
        token,
      },
    })
  } catch (error) {
    console.error('[v0] Token generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate token' },
      { status: 500 }
    )
  }
}
