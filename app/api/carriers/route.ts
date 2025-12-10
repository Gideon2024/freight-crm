import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const carriers = await prisma.carrier.findMany({
      include: {
        contacts: true,
      },
      orderBy: {
        name: 'asc',
      },
    })
    return NextResponse.json(carriers)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch carriers' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, mcNumber, notes } = body

    console.log('Received carrier data:', { name, mcNumber, notes })

    if (!name || !mcNumber) {
      return NextResponse.json(
        { error: 'Name and MC number are required' },
        { status: 400 }
      )
    }

    console.log('Attempting to create carrier with Prisma...')
    console.log('DATABASE_URL:', process.env.DATABASE_URL)

    const carrier = await prisma.carrier.create({
      data: {
        name: name.trim(),
        mcNumber: mcNumber.trim(),
        notes: notes?.trim() || null,
      },
    })

    console.log('Carrier created successfully:', carrier.id)
    return NextResponse.json(carrier, { status: 201 })
  } catch (error) {
    console.error('Error creating carrier:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    const errorStack = error instanceof Error ? error.stack : undefined
    console.error('Error details:', { errorMessage, errorStack })
    
    // Extract more detailed error information
    let detailedError = errorMessage
    if (error && typeof error === 'object') {
      // Check for Prisma-specific errors
      if ('code' in error) {
        detailedError = `Database error (${error.code}): ${errorMessage}`
      }
      if ('meta' in error && error.meta) {
        console.error('Prisma error meta:', error.meta)
        detailedError += ` - ${JSON.stringify(error.meta)}`
      }
    }
    
    return NextResponse.json(
      { error: 'Failed to create carrier', details: detailedError },
      { status: 500 }
    )
  }
}

