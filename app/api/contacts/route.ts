import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const carrierId = searchParams.get('carrierId')
    const region = searchParams.get('region')

    const where: any = {}
    if (carrierId) {
      where.carrierId = carrierId
    }
    if (region) {
      where.region = region
    }

    const contacts = await prisma.contact.findMany({
      where,
      include: {
        carrier: {
          select: {
            name: true,
            mcNumber: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    })

    return NextResponse.json(contacts)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { carrierId, name, email, phone, region } = body

    if (!carrierId || !name || !email || !phone || !region) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    const contact = await prisma.contact.create({
      data: {
        carrierId,
        name,
        email,
        phone,
        region,
      },
      include: {
        carrier: {
          select: {
            name: true,
            mcNumber: true,
          },
        },
      },
    })

    return NextResponse.json(contact, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    )
  }
}


