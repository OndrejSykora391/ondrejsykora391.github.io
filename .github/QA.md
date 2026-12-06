# Quality assurance methodology

## Commit checks

`lab-checks.yml` runs on every push and pull request to `main`, and weekly. It retains the established browser and scientific suites and runs them in Chromium, Firefox and WebKit. Each browser job checks the homepage and all 43 laboratory pages at desktop, tablet and mobile widths, checks feedback and analytics integration, exercises controls, and runs the scientific reference and accessibility suites.

`performance.yml` runs on demand and weekly. It records timings and browser memory information where Chromium exposes it. These measurements are environment-specific baselines, not universal device guarantees.

## Scientific checks

The suite keeps the existing 551 independent numerical assertions. It adds seeded, reproducible tests of the minimum, maximum and one pseudorandom in-range value for every enabled range control on every laboratory. It also rejects non-finite displayed results and invalid SVG geometry. Reference checks use physical definitions, conservation laws, independently evaluated limiting cases, and explicit unit conversions where represented by the laboratory.

Browser assertions are regression evidence, not proof that every scientific assumption or educational interpretation is valid. Review model assumptions and compare high-impact teaching claims with authoritative scientific sources before describing the collection as certified.

## Privacy and anonymity checks

The repository Actions secret `OSC_ANONYMITY_DENYLIST` must contain newline-separated private identity strings. The scanner checks tracked source and available Git author/committer metadata without printing secret values or matched text. GitHub does not make repository secrets available to fork pull requests, so the secret scan is skipped for those runs. The public Google Form is reviewed through its responder page only; response data and its private sheet are outside this audit.

Automated scans cannot remove information from public Git history, search-engine caches, external accounts or third-party telemetry. Repository and deployment access controls must be reviewed separately in GitHub and the hosting provider.

## Accessibility and visual coverage

Automated checks examine control names, image alternatives, visible focus, text contrast estimates, clipped controls and horizontal overflow at two viewport widths. They do not replace manual keyboard, screen-reader, color-vision, zoom, or device testing. There is no screenshot-based visual baseline yet; geometry and visible controls are checked, but pixel-level drift is not.

## Live integrations

Browser checks verify the Cloudflare beacon configuration and continued lab operation when its host is blocked, the homepage feedback link, and each laboratory's encoded title in the prefilled form URL. They do not inspect Google Forms response settings, destination spreadsheet access, or notification recipients.
