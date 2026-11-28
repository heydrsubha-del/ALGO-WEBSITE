# Security Policy

This covers the **public website** (static HTML, CSS and JavaScript). Security issues in the analysis app are covered by the project's own `SECURITY.md`.

## Supported versions

Only the latest commit on `main` receives fixes.

## Reporting a vulnerability

**Do not open a public issue.** Report privately through GitHub:
<https://github.com/heydrsubha-del/SMART-INDIA-HACKATHON-PROJECT-26106/security/advisories/new>

Please include the affected file or URL, steps to reproduce, the impact, and a suggested fix if you have one. Never include real credentials, personal data or real email content.

| Stage | Target |
| --- | --- |
| Acknowledgement | 3 business days |
| Initial assessment | 7 days |
| Fix for confirmed issues | 30 days |

## What the site does and does not do

- Static files only: no backend, database, forms, accounts, analytics or cookies.
- It never receives email or uploads. Every "Launch app" link opens the separate hosted app.
- The only data kept is the theme choice (`light` or `dark`) in the visitor's `localStorage`.
- No third-party scripts, fonts or images are loaded.
- External links use `rel="noreferrer"`.

## In scope

- Cross-site scripting or content injection in the site files
- Links that redirect to an unintended destination
- Accidentally committed secrets, keys or personal data
- Missing or weak security headers on the hosted site

## Out of scope

- Vulnerabilities in the Streamlit app (report under the project policy)
- Issues in the hosting platform or browsers
- Findings that need a compromised device
- Denial of service, spam or social engineering

## Recommended response headers

Set these at your host (for example a `_headers` file or the platform's header settings). The script hash below matches the inline theme script currently in `index.html`; **regenerate it if that script changes**.

```
Content-Security-Policy: default-src 'none'; script-src 'self' 'sha256-bi8v1F0OmLwi3gvxK/51Py2yrtCkymJSgYYqyNSDQmk='; style-src 'self' 'unsafe-inline'; img-src 'self'; connect-src 'none'; font-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

`style-src 'unsafe-inline'` is needed only for the small `style="--w:…"` values used by the charts.

## Safe harbour

Good-faith research that follows this policy, avoids privacy violations and service disruption, and uses only your own data will not be pursued legally. Credit is given unless you prefer to stay anonymous.
