import type { Metadata } from 'next'
import EventsContent from './components/eventsContent'

// Events data is still placeholder content: keep it out of search results
export const metadata: Metadata = {
  title: 'Events',
  robots: { index: false, follow: true },
}

export default function Events() {
  return (
    <section>
      <EventsContent />
    </section>
  );
}
