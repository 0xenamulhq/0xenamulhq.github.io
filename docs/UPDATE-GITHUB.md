# Keeping your computer in sync with GitHub

Claude now pushes changes straight to `main` on GitHub. Your local copy only needs
to download them.

## Every time Claude says it has pushed

In PowerShell, inside your local clone (the folder that contains `.git`):

```powershell
git pull
npm ci          # only needed when package.json changed
npm run dev     # look at the site locally, including the hidden workspace
```

To see what changed, open the commit on GitHub (Commits tab) or run:

```powershell
git log --stat -1
```

## One-time fix (4 Dec 2026)

Your local clone may still hold the broken merge from 4 Dec (files with
`<<<<<<< HEAD` markers). The fixed version is on GitHub, so make your copy match it:

```powershell
git merge --abort          # only if Git says a merge is in progress
git fetch origin
git reset --hard origin/main
```

`reset --hard` replaces tracked files with the GitHub version. Your private notes in
`private/` are git-ignored, so they are not touched. If you changed any tracked file
yourself and have not pushed it, copy it somewhere safe first.

## Avoiding conflicts

- Run `git pull` before you edit anything yourself.
- If `git pull` reports a conflict you do not understand, run `git merge --abort`
  and ask Claude. Never commit files that still contain `<<<<<<<`.
