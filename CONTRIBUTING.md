# Contributing to APEX Events

Patches are welcome in the drupal.org issue queue:
https://www.drupal.org/project/issues/apex_events. Drupal's coding standards
apply. Report a security problem as `SECURITY.md` describes, never in the
public queue.

## Where a change belongs

- This theme: the printed-program look, the page order in
  `partials/_composition.html.twig`, the speaker, venue and program templates
  and the two components.
- [apex_theme](https://www.drupal.org/project/apex_theme): page structure,
  regions and shared templates. If an issue shows with APEX Theme alone,
  report it there.
- The [apex](https://www.drupal.org/project/apex) and
  [apex_builder](https://www.drupal.org/project/apex_builder) modules:
  settings, behavior and content types.

## CSS rules

- Use the APEX tokens and scheme properties: no hardcoded colors outside
  `css/base/variables.css`.
- Use logical properties only, so right-to-left languages work. Stylelint
  rejects `margin-left` and its relatives.
- Write brand defaults in a layer that loses to the site owner's settings.

## Local checks

```sh
composer phpcs
composer phpstan
composer twig-cs
```

Check the file count as well as the exit code: phpcs exits 0 when it read no
files.

## Before you open the merge request

- [ ] phpcs, phpstan and twig-cs pass, with a file count above zero
- [ ] the change belongs in this theme, not in `apex_theme` or an APEX module
- [ ] no new hardcoded color
- [ ] a change to the page order has a test in `tests/`
