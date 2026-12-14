'use client';

// Keeps event lists honest as dates pass. An event whose last day is before today
// is taken out of the upcoming lists; on the Special Events page it moves to
// "Past events" with its ticket link removed. The static HTML is sorted as of the build
// date (rebuilt daily), so it is right without JavaScript; in the browser the visitor's
// own date takes over.
import Link from 'next/link';
import { Fragment, useSyncExternalStore, type ReactNode } from 'react';
import { Photo } from '@/components/Photo';
import { Pig } from '@/components/Pig';
import { earlierEvents, events, type SiteEvent } from '@/data/events';
import { site } from '@/data/site';

/** Today as YYYY-MM-DD: the visitor's date in the browser, the build date in the static HTML. */
const noSubscribe = () => () => {};
const buildDate = process.env.BUILD_DATE as string;
function useToday() {
  return useSyncExternalStore(noSubscribe, () => new Date().toLocaleDateString('en-CA'), () => buildDate);
}

const isPast = (event: SiteEvent, today: string) => event.ends < today;

function EventArticle({ event, today }: { event: SiteEvent; today: string }) {
  const ended = isPast(event, today);
  return (
    <article className="event">
      {event.poster ? (
        <Photo {...event.poster} sizes="20rem" />
      ) : (
        // No poster yet: the farm's pig on a dark card, decorative only
        <div className="flex aspect-[3/4] w-full max-w-80 items-center justify-center rounded-card bg-ink [.past-events_&]:max-w-40">
          <Pig kind="pink" className="w-3/5!" />
        </div>
      )}
      <div>
        <h3>{event.title}</h3>
        {event.ends === today && <p className="-mt-[0.2rem] mb-[0.9rem] inline-block rounded-pill bg-moss px-[0.7rem] py-[0.2rem] font-sans text-[0.95rem] font-semibold text-white">Last day: today</p>}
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
export function EventSchedule({ lede }: { lede: ReactNode }) {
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
          <p hidden={upcoming.length > 0}>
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
          <ul>
            {earlierEvents.map((e) => (
              <li key={e.title}>
                <strong>{e.dates}:</strong> {e.title}
              </li>
            ))}
          </ul>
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
