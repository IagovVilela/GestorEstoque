import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    const response = NextResponse.json({ sucesso: true })

    // Clear auth cookie
    response.cookies.set('token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 0,
        path: '/',
    })

    return response
}
