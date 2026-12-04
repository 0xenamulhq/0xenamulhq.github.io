# CV

`cv.json` is the single source for your CV. Edit it, then run:

```bash
npm run resume
```

This writes `public/resume.docx` and, if LibreOffice is installed, `public/resume.pdf`.
Without LibreOffice, open `public/resume.docx` in Word and use **File > Save As > PDF**
to `public/resume.pdf`. The site's Resume buttons link to `resume.pdf`.

ATS rules this layout follows: one column, no tables, text boxes, icons or photos,
standard headings (Summary, Technical Skills, Projects, Certifications, Education),
real selectable text, a common font (Calibri 11 pt) and contact details in the body.

Keep it to one page and keep every line true. Add a phone number to `contact` if you
want recruiters to call you, and fill in certification dates when you have them.
