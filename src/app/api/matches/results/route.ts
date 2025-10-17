import { NextResponse } from 'next/server';

export async function GET() {
  // TODO: Connect to your own football data source
  return NextResponse.json([]);
}

export const revalidate = 1800;
