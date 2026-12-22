/**
 * @file
 * APEX Events: a link to each paragraph of a talk transcript.
 *
 * Ids after the first are added here after the browser tried to jump, so the
 * is-targeted class, not :target, is the reliable highlight.
 */

(function (Drupal, once) {
  /**
   * Returns the decoded fragment of the current address, or an empty string.
   *
   * @return {string}
   *   The id named by location.hash, without the leading '#'.
   */
  function currentFragment() {
    const hash = window.location.hash.slice(1);
    if (!hash) {
      return '';
    }
    try {
      return decodeURIComponent(hash);
    } catch (e) {
      return hash;
    }
  }

  /**
   * Marks the paragraph the address names, and brings it into view.
   *
   * @param {HTMLElement[]} paragraphs
   *   The transcript paragraphs that carry a link.
   */
  function markTarget(paragraphs) {
    const id = currentFragment();
    let target = null;
    paragraphs.forEach((paragraph) => {
      const isTarget = id !== '' && paragraph.id === id;
      paragraph.classList.toggle('is-targeted', isTarget);
      if (isTarget) {
        target = paragraph;
      }
    });
    if (target) {
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      target.scrollIntoView({
        behavior: reduce ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }

  /**
   * Builds the link for one paragraph.
   *
   * @param {string} id
   *   The paragraph's id.
   * @param {number} position
   *   The paragraph's place in the transcript, starting at 1.
   *
   * @return {HTMLAnchorElement}
   *   The link, with a hidden glyph and a visually hidden name.
   */
  function buildLink(id, position) {
    const link = document.createElement('a');
    link.className = 'apex-events-transcript-link';
    link.href = `#${id}`;

    const glyph = document.createElement('span');
    glyph.className = 'apex-events-transcript-link__glyph';
    glyph.setAttribute('aria-hidden', 'true');
    glyph.textContent = '#';

    const name = document.createElement('span');
    name.className = 'visually-hidden';
    name.textContent = Drupal.t('Link to paragraph @n of the transcript', {
      '@n': position,
    });

    link.append(glyph, name);
    return link;
  }

  Drupal.behaviors.apexEventsTranscriptLinks = {
    attach(context) {
      once(
        'apex-events-transcript-links',
        'main#main-middle p#transcript',
        context,
      ).forEach((first) => {
        // The transcript is the first paragraph and every paragraph that
        // directly follows it.
        const run = [first];
        let next = first.nextElementSibling;
        while (next && next.tagName === 'P') {
          run.push(next);
          next = next.nextElementSibling;
        }

        const linked = [];
        run.forEach((paragraph, index) => {
          const position = index + 1;
          if (!paragraph.id) {
            const candidate = `transcript-${position}`;
            // Never take an id another element already uses.
            if (document.getElementById(candidate)) {
              return;
            }
            paragraph.id = candidate;
          }
          paragraph.classList.add('apex-events-transcript-passage');
          paragraph.append(
            document.createTextNode(' '),
            buildLink(paragraph.id, position),
          );
          linked.push(paragraph);
        });

        if (!linked.length) {
          return;
        }
        markTarget(linked);
        window.addEventListener('hashchange', () => markTarget(linked));
      });
    },
  };
})(Drupal, once);
