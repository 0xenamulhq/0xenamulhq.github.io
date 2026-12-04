# private/

Everything in this folder stays on your computer. Git ignores it (see `.gitignore`), so it is
never pushed to GitHub and never deployed.

The admin view (`npm run dev`) reads from here:

- `journal/YYYY-MM-DD.md`: your learning log and life updates. Create today's entry with
  `npm run new -- journal`.
- `goals.json`: optional goals shown on the tracker page. Example:

```json
[
  { "title": "TryHackMe WEB1 exam", "progress": 30, "target": 100, "unit": "%", "due": "2027-07-30" },
  { "title": "PortSwigger labs", "progress": 25, "target": 100, "unit": "%" }
]
```

- `cv/cv.json`: your private CV. Run `npm run cv` to build `cv/CV.docx` and `cv/CV.pdf`
  (the PDF needs LibreOffice; otherwise open CV.docx in Word and save as PDF). It is never
  published: not on GitHub, not on the website.

Back this folder up yourself (cloud drive, encrypted USB). It is not in git.
