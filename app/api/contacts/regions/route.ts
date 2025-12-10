import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const contacts = await prisma.contact.findMany({
      select: {
        region: true,
      },
      distinct: ['region'],
      orderBy: {
        region: 'asc',
      },
    })

    const regions = contacts.map((contact) => contact.region)
    return NextResponse.json(regions)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch regions' },
      { status: 500 }
    )
  }
}


