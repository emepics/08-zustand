# NoteHub • Persistent note drafts

A Next.js app with route-specific metadata, Open Graph previews and Roboto. Zustand persists only the draft fields. Cancel preserves a draft, and successful creation clears it.

## Getting started

1. Use Node.js 22.12 or later and run `npm ci`.
2. Set `NEXT_PUBLIC_NOTEHUB_TOKEN` to a dedicated disposable [NoteHub course token](https://notehub-public.goit.study/api/docs) in an untracked `.env.local`. This course configuration exposes the value to the browser. Use only disposable training data. Do not deploy private credentials.
3. Run `npm run dev` and open the local URL printed by the framework.

## Checks

Run `npm run lint` and `npm run build`. Use `npm run start` for the production build.

Open /notes/action/create, enter a title and cancel. Reopen and refresh to verify persistence. Save the test note and check that the next form is empty.

## Credits

[Roman Havryliuk](https://github.com/emepics) • GoIT module 8. [GoIT styles and course resources](https://github.com/goitacademy/react-notehub-styles) are credited in GOIT-LICENSE.txt.
