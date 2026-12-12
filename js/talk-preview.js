/**
 * @file
 * APEX Events: program card preview on the call-for-speakers proposal form.
 *
 * While a speaker types, a card under the "What is the talk about?" field
 * shows how the talk will look in the program: title, speaker, the first
 * paragraph of the description and its word count. Nothing is stored or sent;
 * the form and its submit are untouched. Without JavaScript the form is as
 * before. Visitor input is written with textContent only, never as markup.
 */

// cspell:ignore webform

(function (Drupal, once) {
  let instance = 0;

  /**
   * Counts the words in a text: runs of characters between white space.
   *
   * @param {string} text
   *   The text to count.
   *
   * @return {number}
   *   The number of words.
   */
  function countWords(text) {
    const trimmed = text.trim();
    return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
  }

  /**
   * Returns the first paragraph: the text before the first blank line.
   *
   * @param {string} text
   *   The whole description.
   *
   * @return {string}
   *   The first paragraph, trimmed.
   */
  function firstParagraph(text) {
    return text
      .trim()
      .split(/\n[ \t]*\n/)[0]
      .trim();
  }

  /**
   * Creates an element with a class.
   *
   * @param {string} tag
   *   The element name.
   * @param {string} className
   *   The class to set.
   *
   * @return {HTMLElement}
   *   The new element.
   */
  function make(tag, className) {
    const element = document.createElement(tag);
    element.className = className;
    return element;
  }

  /**
   * Writes a value, or a placeholder when the value is empty.
   *
   * @param {HTMLElement} element
   *   The line on the card.
   * @param {string} value
   *   The speaker's text.
   * @param {string} placeholder
   *   The text shown while the field is empty.
   */
  function writeLine(element, value, placeholder) {
    const empty = value === '';
    element.textContent = empty ? placeholder : value;
    element.classList.toggle('is-placeholder', empty);
  }

  Drupal.behaviors.apexEventsTalkPreview = {
    attach(context) {
      once(
        'apex-events-talk-preview',
        'form.webform-submission-fw-proposal-form',
        context,
      ).forEach((form) => {
        const title = form.querySelector('input[name="talk_title"]');
        const speaker = form.querySelector('input[name="your_name"]');
        const about = form.querySelector(
          'textarea[name="what_is_the_talk_about"]',
        );
        const aboutItem = about ? about.closest('.js-form-item') : null;
        if (!title || !speaker || !about || !aboutItem) {
          return;
        }

        instance += 1;
        const headingId = `apex-events-talk-preview-heading-${instance}`;

        const section = make('section', 'apex-events-talk-preview');
        section.setAttribute('aria-labelledby', headingId);

        const heading = make('h3', 'apex-events-talk-preview__heading');
        heading.id = headingId;
        heading.textContent = Drupal.t(
          'How your talk will look in the program',
        );

        const card = make('div', 'apex-events-talk-preview__card');
        const cardTitle = make('p', 'apex-events-talk-preview__title');
        const cardSpeaker = make('p', 'apex-events-talk-preview__speaker');
        const cardSummary = make('p', 'apex-events-talk-preview__summary');
        const cardCount = make('p', 'apex-events-talk-preview__count');
        card.append(cardTitle, cardSpeaker, cardSummary, cardCount);

        // Polite announcement of the word count only, after a pause in typing;
        // the card itself is not a live region.
        const status = make('p', 'visually-hidden');
        status.setAttribute('aria-live', 'polite');

        section.append(heading, card, status);
        aboutItem.after(section);

        let frame = 0;
        let announceTimer = 0;
        let lastAnnounced = -1;

        const render = () => {
          frame = 0;
          const words = countWords(about.value);
          writeLine(cardTitle, title.value.trim(), Drupal.t('Your talk title'));
          writeLine(cardSpeaker, speaker.value.trim(), Drupal.t('Your name'));
          writeLine(
            cardSummary,
            firstParagraph(about.value),
            Drupal.t('The first paragraph of your description appears here.'),
          );
          cardCount.textContent = Drupal.formatPlural(
            words,
            '1 word',
            '@count words',
          );
          return words;
        };

        const announce = () => {
          announceTimer = 0;
          const words = countWords(about.value);
          if (words === lastAnnounced) {
            return;
          }
          lastAnnounced = words;
          status.textContent = Drupal.formatPlural(
            words,
            'Your description has 1 word.',
            'Your description has @count words.',
          );
        };

        const schedule = (event) => {
          if (!frame) {
            frame = window.requestAnimationFrame(render);
          }
          if (event && event.target === about) {
            window.clearTimeout(announceTimer);
            announceTimer = window.setTimeout(announce, 1500);
          }
        };

        form.addEventListener('input', (event) => {
          if (
            event.target === title ||
            event.target === speaker ||
            event.target === about
          ) {
            schedule(event);
          }
        });
        // A form reset clears the fields after the event; render afterwards.
        form.addEventListener('reset', () => {
          window.setTimeout(() => schedule(null), 0);
        });

        // Values the browser restored (back button, autofill) show at once;
        // the first count is not announced.
        lastAnnounced = render();
      });
    },
  };
})(Drupal, once);
