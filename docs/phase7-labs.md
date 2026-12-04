# Phase 7: practical labs and assessments

Data: `src/content/labs/*.json` (schema `lab` in `src/lib/kms-schema.mjs`). One file per lab; topics link to labs by listing the lab id in the lab's `topics` (the topic's own `labs` list is also honoured).

Every lab has: objective, prerequisites, environment (kind, name, setup), authorisation, optional synthetic sample data, steps, expected observations, questions, evidence to keep, safety, references.

Validator rules (`npm run check:content`): authorisation required; topics, commands and tools must exist; lab text may contain only private or documentation IP addresses (10.x, 172.16-31.x, 192.168.x, 127.x, 192.0.2.x, 198.51.100.x, 203.0.113.x); no links in lab text (links go in references, which use the host allowlist); no credential-looking text.

Browser storage: `portfolio:kms:labs:v1` = { labId: { status, steps[], evidence (max 5000), completedOn, unguided } }. Sanitised on every read and import. Included in the Export/Import backup (older backups without labs leave stored labs untouched).

"Completed without the steps" is a self-declared claim and is reported separately from "completed". Nothing raises topic mastery automatically.

Pages: /admin/labs/, /admin/labs/<id>/ (challenge mode via the Hide steps button or ?challenge=1), a Practical labs section on topic pages, lab results in search, a labs summary on /admin/revision/.
