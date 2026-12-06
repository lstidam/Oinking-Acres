// Keeps event lists honest as dates pass. Anything marked data-ends="YYYY-MM-DD"
// whose last day is before today is taken out of the upcoming lists. On the
// Special Events page it moves to "Past events" with its ticket link removed.
// Without JavaScript the pages still show every event with its full dates.
(function () {
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in the visitor's time zone
  const pastHolder = document.querySelector('.past-events');

  const dateLists = new Set(Array.from(document.querySelectorAll('li[data-ends]'), (li) => li.parentElement));

  document.querySelectorAll('[data-ends]').forEach((item) => {
    const ends = item.getAttribute('data-ends');

    if (ends >= today) {
      if (ends === today && item.matches('.event')) {
        const note = document.createElement('p');
        note.className = 'event-today';
        note.textContent = 'Last day: today';
        item.querySelector('h3').after(note);
      }
      return;
    }

    if (pastHolder && item.matches('.event')) {
      const link = item.querySelector('.event-link');
      if (link) link.textContent = 'This event has ended.';
      item.querySelector('h3').classList.add('event-ended');
      pastHolder.append(item);
    } else {
      item.remove();
    }
  });

  dateLists.forEach((list) => {
    if (list.children.length) return;
    const note = document.createElement('li');
    note.innerHTML = 'No dates are listed right now. Check the <a href="special-events.html">Special Events page</a> for updates.';
    list.append(note);
  });

  const upcoming = document.querySelectorAll('#upcoming ~ .event');
  const emptyNote = document.querySelector('.no-upcoming');
  if (emptyNote && upcoming.length === 0) emptyNote.hidden = false;
})();
