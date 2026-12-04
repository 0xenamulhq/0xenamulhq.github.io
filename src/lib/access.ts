// One place decides what the current build is allowed to show.
//
//   npm run dev          admin view, local only: everything, including drafts, private notes, journal, goals
//   npm run dev:public   public view: exactly what visitors will see
//   npm run build        builds the public site AND an unlisted copy of the admin UI (see hidden.config.json)
//   npm run build:admin  full admin build for your own eyes only, never publish it
//
// Three modes:
//   public  the normal site
//   admin   admin UI + all content (local only)
//   hidden  admin UI, but only content that is already public. Used for the unlisted copy that is
//           deployed with the site. Drafts, private notes, journal and goals are never included.
//
// Anything excluded is left out at BUILD time, so it is never sent to a browser.
// (A password check in the browser would not protect anything on a static site.)

export type ViewMode = 'admin' | 'hidden' | 'public';

const mode = import.meta.env.MODE;

export const viewMode: ViewMode =
  mode === 'development' || mode === 'admin' ? 'admin' : mode === 'hidden' ? 'hidden' : 'public';

/** Show the admin interface (revision hub, report builder, progress ticks...). */
export const isAdmin: boolean = viewMode !== 'public';
/** Show drafts, private notes, journal and goals. Only ever true on your own computer. */
export const showPrivate: boolean = viewMode === 'admin';
export const isHidden: boolean = viewMode === 'hidden';
export const isProd: boolean = import.meta.env.PROD;
