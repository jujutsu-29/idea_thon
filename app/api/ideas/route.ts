import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const ideas = await prisma.idea.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(ideas);
  } catch (error) {
    console.error('Error fetching ideas:', error);
    return NextResponse.json({ error: 'Error fetching ideas' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { text } = await request.json();
    if (!text || text.length > 280) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }
    const newIdea = await prisma.idea.create({
      data: {
        text,
      },
    });
    return NextResponse.json(newIdea, { status: 201 });
  } catch (error) {
    console.error('Error creating idea:', error);
    return NextResponse.json({ error: 'Error creating idea' }, { status: 500 });
  }
}