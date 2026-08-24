import { Response } from 'express';
import { prisma } from '../prisma';
import { AuthRequest } from '../middleware/auth';
import { logAudit } from '../middleware/audit';

export const getLibraryBooks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { search, subject, type } = req.query;

    const where: any = {};
    if (subject) where.subject = String(subject);
    if (type) where.type = String(type);
    if (search) {
      const searchStr = String(search);
      where.OR = [
        { title: { contains: searchStr } },
        { author: { contains: searchStr } },
        { isbn: { contains: searchStr } },
      ];
    }

    const books = await prisma.libraryBook.findMany({
      where,
      orderBy: { title: 'asc' },
    });

    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch library books' });
  }
};

export const borrowBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const id = String(req.params.id);
    const { userName, userEmail } = req.body;

    const book = await prisma.libraryBook.findUnique({ where: { id } });
    if (!book) {
      res.status(404).json({ error: 'Book not found' });
      return;
    }

    if (book.availableCopies <= 0) {
      res.status(400).json({ error: 'No available copies left for this book' });
      return;
    }

    const dueAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000); // 14 days loan

    const [loan] = await prisma.$transaction([
      prisma.bookLoan.create({
        data: {
          bookId: id,
          userId: req.user?.id || null,
          userName: userName ? String(userName) : req.user?.name || 'Student',
          userEmail: userEmail ? String(userEmail) : req.user?.email || 'student@kestrel.edu',
          dueAt,
        },
      }),
      prisma.libraryBook.update({
        where: { id },
        data: { availableCopies: { decrement: 1 } },
      }),
    ]);

    await logAudit(req.user?.id || null, 'BOOK_BORROWED', 'BookLoan', loan.id, { bookId: id, bookTitle: book.title });

    res.status(201).json({ message: 'Book borrowed successfully', loan, dueAt });
  } catch (error) {
    console.error('Borrow book error:', error);
    res.status(500).json({ error: 'Failed to borrow book' });
  }
};

export const returnBook = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const loanId = String(req.params.loanId);

    const loan = await prisma.bookLoan.findUnique({ where: { id: loanId } });
    if (!loan) {
      res.status(404).json({ error: 'Loan record not found' });
      return;
    }

    if (loan.returnedAt) {
      res.status(400).json({ error: 'Book has already been returned' });
      return;
    }

    await prisma.$transaction([
      prisma.bookLoan.update({
        where: { id: loanId },
        data: { returnedAt: new Date() },
      }),
      prisma.libraryBook.update({
        where: { id: loan.bookId },
        data: { availableCopies: { increment: 1 } },
      }),
    ]);

    await logAudit(req.user?.id || null, 'BOOK_RETURNED', 'BookLoan', loanId);

    res.json({ message: 'Book successfully returned' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to return book' });
  }
};
