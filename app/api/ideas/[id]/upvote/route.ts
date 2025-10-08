import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const updatedIdea = await prisma.idea.update({
      where: { id },
      data: {
        upvotes: {
          increment: 1,
        },
      },
    });

    return NextResponse.json(updatedIdea);
  } catch (error) {
    console.error(`Error upvoting idea ${params.id}:`, error);
    return NextResponse.json({ error: 'Error upvoting idea' }, { status: 500 });
  }
}