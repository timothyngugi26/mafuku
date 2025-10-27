import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Testing database connection...')
  
  // Test creating a user
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      name: 'Test User',
    },
  })
  console.log('✅ Created user:', user)

  // Test creating a book
  const book = await prisma.book.create({
    data: {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      userId: user.id,
    },
  })
  console.log('✅ Created book:', book)

  // Test querying books
  const books = await prisma.book.findMany({
    include: { user: true }
  })
  console.log('✅ All books with users:', books)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())