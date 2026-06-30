import { NextResponse } from 'next/server';
import { calendarService } from '@/lib/calendar-service';

export async function POST(req: Request) {
  try {
    const { token } = await req.json();
    if (!token) return NextResponse.json({ error: "Missing Token" }, { status: 401 });

    const events = await calendarService.getUpcomingEvents(token);
    
    return NextResponse.json({ 
      status: "success",
      events: events,
      count: events.length
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ error: "An unknown error occurred" }, { status: 500 });
  }
}