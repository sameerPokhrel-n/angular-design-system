# Angular Design System

An accessible component library built with Angular 22. Work in progress.

| Component              | Status        |
| ---------------------- | ------------- |
| Button                 | First version |
| Text input, form field | Planned       |

## Run it

Needs Node 22.22 or later and Chrome for tests.

    npm ci
    npm start          # docs at http://localhost:4200
    npm run test:ci
    npm run lint
    npm run build

`npm start` builds the library once. While changing components, run `npx ng build ui --watch` in a second terminal.

## Use the button

    <button spButton type="button" variant="secondary">Cancel</button>

## Decisions

- The button is an attribute on a native `<button>`, which keeps keyboard and form behaviour.
- Components use semantic tokens only, so themes change in one file.
- Tests use Karma and Jasmine.
