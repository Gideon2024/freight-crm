import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const carrier = await prisma.carrier.findUnique({
      where: { id: params.id },
      include: {
        contacts: true,
      },
    })

    if (!carrier) {
      return NextResponse.json(
        { error: 'Carrier not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(carrier)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch carrier' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, mcNumber, notes } = body

    if (!name || !mcNumber) {
      return NextResponse.json(
        { error: 'Name and MC number are required' },
        { status: 400 }
      )
    }

    const carrier = await prisma.carrier.update({
      where: { id: params.id },
      data: {
        name,
        mcNumber,
        notes: notes || null,
      },
    })

    return NextResponse.json(carrier)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update carrier' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.carrier.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Carrier deleted successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete carrier' },
      { status: 500 }
    )
  }
}


