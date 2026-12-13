'use client';

// Keeps event lists honest as dates pass. An event whose last day is before today
// is taken out of the upcoming lists; on the Special Events page it moves to
// "Past events" with its ticket link removed. The server-rendered HTML lists every
// event, so without JavaScript the pages still show every event with its full dates.
import Link from 'next/link';
import { Fragment, useSyncExternalStore, type ReactNode } from 'react';
import { SqsImage } from '@/components/SqsImage';
import { events, type SiteEvent } from '@/data/events';
import { site } from '@/data/site';

/** Today as YYYY-MM-DD in the visitor's time zone; null until mounted in the browser. */
const noSubscribe = () => () => {};
function useToday() {
  return useSyncExternalStore(noSubscribe, () => new Date().toLocaleDateString('en-CA'), () => null);
}

const isPast = (event: SiteEvent, today: string | null) => today !== null && event.ends < today;

function EventArticle({ event, today }: { event: SiteEvent; today: string | null }) {
  const ended = isPast(event, today);
  return (
    <article className="event">
      {event.poster ? <SqsImage {...event.poster} sizes="20rem" /> : <div></div>}
      <div>
        <h3 className={ended ? 'event-ended' : undefined}>{event.title}</h3>
        {event.ends === today && <p className="-mt-[0.2rem] mb-[0.9rem] inline-block rounded-2xl bg-teal-deep px-[0.7rem] py-[0.2rem] font-sans text-[0.95rem] font-semibold text-white">Last day: today</p>}
        <dl className="facts">
          {event.facts.map(([label, value]) => (
            <Fragment key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        {event.details}
        <p className="m-0">
          {ended ? (
            'This event has ended.'
          ) : (
            <a className={event.link.button ? 'button' : undefined} href={event.link.href}>
              {event.link.label}
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

/** Special Events page: upcoming section, then past section with earlier events below. */
export function EventSchedule({ lede, earlierPast }: { lede: ReactNode; earlierPast: ReactNode }) {
  const today = useToday();
  const upcoming = events.filter((e) => !isPast(e, today));
  const past = events.filter((e) => isPast(e, today));

  return (
    <>
      <section className="section">
        <div className="wrap">
          {lede}
          <h2 id="upcoming">Upcoming events</h2>
          {upcoming.map((event) => (
            <EventArticle key={event.title} event={event} today={today} />
          ))}
          <p className="no-upcoming" hidden={upcoming.length > 0}>
            No upcoming events are listed right now. New dates are posted on the{' '}
            <a href={site.officialEventsUrl}>official events calendar</a>.
          </p>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <h2 id="past">Past events</h2>
          <p>These events have already happened, and tickets are no longer sold.</p>
          <div className="past-events">
            {past.map((event) => (
              <EventArticle key={event.title} event={event} today={today} />
            ))}
          </div>
          {earlierPast}
        </div>
      </section>
    </>
  );
}

/** Visit page: short list of upcoming dates. */
export function UpcomingDatesList() {
  const today = useToday();
  const upcoming = events.filter((e) => !isPast(e, today));

  return (
    <ul>
      {upcoming.map((event) => (
        <li key={event.title}>
          <strong>{event.shortDates}:</strong> {event.title}
          {event.shortSuffix}
        </li>
      ))}
      {upcoming.length === 0 && (
        <li>
          No dates are listed right now. Check the <Link href="/special-events/">Special Events page</Link> for updates.
        </li>
      )}
    </ul>
  );
}
