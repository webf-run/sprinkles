import CalendarClock from '@lucide/solid/icons/calendar-clock';
import { AnnouncementCard } from '@webf/sprinkles';

export default function Example() {
  return (
    <AnnouncementCard
      class='max-w-xl'
      icon={CalendarClock}
      eyebrow='Deadline'
      caption='Admissions office'
      tag='Closing soon'
      tagVariant='notice'
      title='Last week to apply'
      subtitle='for the autumn term'
      description='Applications close on 30 June. Late applications go on the waiting list.'
      dateLabel='Published'
      date='23 Jun 2026'
      actionLabel='Apply now'
      actionHref='#'
    />
  );
}
