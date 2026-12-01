// One place decides what the current build is allowed to show.
//
//   npm run dev          admin view: everything, including drafts, private notes, revision hub
//   npm run dev:public   public view: exactly what visitors will see
//   npm run build        public build: safe to publish
//   npm run build:admin  admin build: for your own eyes only, never publish it publicly
//
// Admin-only content is excluded at BUILD time, so it is never sent to visitors.
// (A password check in the browser would not protect anything on a static site.)

export type ViewMode = 'admin' | 'public';

const mode = import.meta.env.MODE;

export const viewMode: ViewMode = mode === 'development' || mode === 'admin' ? 'admin' : 'public';
export const isAdmin: boolean = viewMode === 'admin';
export const isProd: boolean = import.meta.env.PROD;
