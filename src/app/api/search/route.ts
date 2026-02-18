import { NextRequest, NextResponse } from 'next/server';
import { searchGames, getSearchSuggestions } from '@/lib/search';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || undefined;
  const wantSuggestions = searchParams.get('suggestions') === 'true';

  if (!query || query.length < 2) {
    return NextResponse.json({ results: [], suggestions: [] });
  }

  if (wantSuggestions) {
    const suggestions = await getSearchSuggestions(query);
    return NextResponse.json({ suggestions });
  }

  const results = await searchGames(query, category);
  return NextResponse.json({ results });
}
