// Builds an ATS-friendly CV from private/cv/cv.json.
//   npm run cv
// Output: private/cv/CV.docx (always) and private/cv/CV.pdf (when LibreOffice is installed).
// private/ is git-ignored: the CV never reaches GitHub or the website.
// ATS rules followed: one column, no tables, images or text boxes, standard section
// headings, real text (not images), common font, plain bullets, contact details in the body.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, BorderStyle,
  TabStopType, ExternalHyperlink,
} from 'docx';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const dir = path.join(root, 'private/cv');
const src = path.join(dir, 'cv.json');
if (!fs.existsSync(src)) {
  console.error('private/cv/cv.json not found. Put your cv.json there first (see private/README.md).');
  process.exit(1);
}
const cv = JSON.parse(fs.readFileSync(src, 'utf8'));

const FONT = 'Calibri';
const BODY = 22; // half-points: 11 pt
const RIGHT_TAB = 9746; // A4 width minus 0.75 in margins, in DXA

const heading = (text) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 160, after: 60 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '444444', space: 1 } },
    children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 23, font: FONT })],
  });

const bullet = (text) =>
  new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { after: 20 },
    children: [new TextRun({ text, size: BODY, font: FONT })],
  });

// "Title ............ right-aligned text" on one line
const lineWithRight = (left, right, sub) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 80, after: 20 },
    tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
    children: [
      new TextRun({ text: left, bold: true, size: BODY, font: FONT }),
      ...(sub ? [new TextRun({ text: ` | ${sub}`, size: BODY, font: FONT, italics: true })] : []),
      ...(right ? [new TextRun({ text: `\t${right}`, size: BODY, font: FONT })] : []),
    ],
  });

const linkFor = (text) => {
  const href = text.includes('@') ? `mailto:${text}` : `https://${text}`;
  return new ExternalHyperlink({ link: href, children: [new TextRun({ text, size: 20, font: FONT, color: '1F4E79' })] });
};

const contactRuns = [];
cv.contact.forEach((c, i) => {
  if (i) contactRuns.push(new TextRun({ text: ' | ', size: 20, font: FONT }));
  contactRuns.push(linkFor(c));
});

const children = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text: cv.name, bold: true, size: 36, font: FONT })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: cv.title, size: 23, font: FONT })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: contactRuns }),

  heading('Summary'),
  new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: cv.summary, size: BODY, font: FONT })] }),

  heading('Technical Skills'),
  ...cv.skills.map(
    (s) =>
      new Paragraph({
        spacing: { after: 30 },
        children: [
          new TextRun({ text: `${s.label}: `, bold: true, size: BODY, font: FONT }),
          new TextRun({ text: s.items, size: BODY, font: FONT }),
        ],
      }),
  ),

  heading('Projects'),
  ...cv.projects.flatMap((p) => [lineWithRight(p.name, p.link, p.tech), ...p.bullets.map(bullet)]),

  heading(cv.experience_title),
  ...cv.experience.flatMap((e) => [lineWithRight(e.name, e.dates), ...e.bullets.map(bullet)]),

  heading('Certifications'),
  ...cv.certifications.map(bullet),

  heading('Education'),
  ...cv.education.flatMap((e) => [
    lineWithRight(e.degree, e.dates),
    ...(e.school ? [new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: e.school, size: BODY, font: FONT })] })] : []),
    ...(e.details ? [new Paragraph({ children: [new TextRun({ text: e.details, size: BODY, font: FONT })] })] : []),
  ]),
];

const doc = new Document({
  creator: cv.name,
  title: `${cv.name} - CV`,
  description: cv.title,
  styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [{ level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } }, // A4, 0.75 in margins
      },
      children,
    },
  ],
});

const out = path.join(dir, 'CV.docx');
fs.writeFileSync(out, await Packer.toBuffer(doc));
console.log(`wrote ${path.relative(root, out)}`);

// PDF: convert the same file with LibreOffice when available, so both versions match.
const candidates = ['soffice', 'libreoffice', 'C:\\Program Files\\LibreOffice\\program\\soffice.exe'];
let done = false;
for (const bin of candidates) {
  try {
    execFileSync(bin, ['--headless', '--convert-to', 'pdf', '--outdir', dir, out], { stdio: 'ignore' });
    done = fs.existsSync(path.join(dir, 'CV.pdf'));
    if (done) break;
  } catch {
    /* try the next one */
  }
}
console.log(done ? 'wrote private/cv/CV.pdf' : 'LibreOffice not found: open private/cv/CV.docx in Word and use File > Save As > PDF (CV.pdf)');
