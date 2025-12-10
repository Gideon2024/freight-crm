import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create carriers
  const carrier1 = await prisma.carrier.create({
    data: {
      name: 'Swift Transportation',
      mcNumber: 'MC-123456',
      notes: 'Large fleet, specializes in long-haul routes',
      contacts: {
        create: [
          {
            name: 'John Smith',
            email: 'john.smith@swift.com',
            phone: '555-0101',
            region: 'West Coast',
          },
          {
            name: 'Sarah Johnson',
            email: 'sarah.j@swift.com',
            phone: '555-0102',
            region: 'East Coast',
          },
          {
            name: 'Mike Davis',
            email: 'mike.davis@swift.com',
            phone: '555-0103',
            region: 'Midwest',
          },
        ],
      },
    },
  })

  const carrier2 = await prisma.carrier.create({
    data: {
      name: 'Schneider National',
      mcNumber: 'MC-234567',
      notes: 'Reliable service, good rates',
      contacts: {
        create: [
          {
            name: 'Emily Brown',
            email: 'emily.brown@schneider.com',
            phone: '555-0201',
            region: 'South',
          },
          {
            name: 'David Wilson',
            email: 'david.wilson@schneider.com',
            phone: '555-0202',
            region: 'West Coast',
          },
        ],
      },
    },
  })

  const carrier3 = await prisma.carrier.create({
    data: {
      name: 'J.B. Hunt Transport',
      mcNumber: 'MC-345678',
      notes: 'Excellent for refrigerated loads',
      contacts: {
        create: [
          {
            name: 'Lisa Anderson',
            email: 'lisa.anderson@jbhunt.com',
            phone: '555-0301',
            region: 'Northeast',
          },
          {
            name: 'Robert Taylor',
            email: 'robert.taylor@jbhunt.com',
            phone: '555-0302',
            region: 'Midwest',
          },
          {
            name: 'Jennifer Martinez',
            email: 'jennifer.m@jbhunt.com',
            phone: '555-0303',
            region: 'South',
          },
        ],
      },
    },
  })

  const carrier4 = await prisma.carrier.create({
    data: {
      name: 'Werner Enterprises',
      mcNumber: 'MC-456789',
      notes: 'Fast turnaround times',
      contacts: {
        create: [
          {
            name: 'Michael Thompson',
            email: 'michael.t@werner.com',
            phone: '555-0401',
            region: 'West Coast',
          },
        ],
      },
    },
  })

  console.log('Created carriers:', {
    carrier1: carrier1.name,
    carrier2: carrier2.name,
    carrier3: carrier3.name,
    carrier4: carrier4.name,
  })

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })


