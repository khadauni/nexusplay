import { NextRequest, NextResponse } from 'next/server';
import { getAllCategoriesAdmin, createCategory } from '@/lib/admin/dataManager';
import { categoryFormSchema } from '@/lib/admin/schemas';

export async function GET() {
  try {
    const categories = getAllCategoriesAdmin();
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Failed to get categories:', error);
    return NextResponse.json({ error: 'Failed to load categories' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = categoryFormSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.error.flatten() },
        { status: 400 }
      );
    }

    // Check slug uniqueness
    const categories = getAllCategoriesAdmin();
    if (categories.some((c) => c.slug === validation.data.slug)) {
      return NextResponse.json(
        { error: `A category with slug "${validation.data.slug}" already exists` },
        { status: 409 }
      );
    }

    const category = createCategory(validation.data);
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error('Failed to create category:', error);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
