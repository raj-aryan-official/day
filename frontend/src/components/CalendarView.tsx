import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

export type CalendarEvent = {
  id?: string;
  title: string;
  start: string; // ISO
  end?: string; // ISO
};

export default function CalendarView({ events }: { events: CalendarEvent[] }) {
  return (
    <section className="calendar">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
        events={events}
        height={650}
      />
    </section>
  );
}


