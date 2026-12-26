# Public interface

NOVA serves informational GET and HEAD pages. Insights search performs a GET against this website. There is no public JSON service in this candidate.

The optional sign-in anchor is absent when `NOVA_PRIVATE_ACCOUNT_ENTRY_URL` is empty or invalid. Set it only to the approved HTTPS sign-in endpoint on a Phoenix Nova subdomain. The URL must contain no credentials, query string or fragment. Navigation carries no session, return URL, family or student identifier from NOVA. The destination owns authentication, authorization and session cookies.

## Family Center entry candidate

The two localized Family Center pages and entry redirects are navigation-only presentation surfaces. They are intentionally excluded from the public route/sitemap registry and are marked noindex and no-store. The existing optional approved account link remains the only account entry. The public shell does not issue or resolve Sessions, fetch household data, implement Family OS authorization, or provide a database connection. Until the private service contract and same-origin integration are accepted, the family selector is disabled and no family records are displayed. No new package dependencies or environment variables are required.

## Family Center read-only BFF candidate

The Family Center uses two same-origin GET routes only:

- `GET /api/core/v1/family-os/families?locale=zh|en`
- `GET /api/core/v1/family-os/summary?locale=zh|en&familyId=<explicitly-selected-family>`

The browser never connects to Core or PostgreSQL directly. The server-side BFF forwards only the opaque `__Host-phx-session` cookie over a fixed, private-address, TLS 1.3 mutual-TLS transport. Only the two exact Core routes are allowlisted. The BFF rejects writes, forged identity/role/scope headers, cross-origin requests, redirects, upstream cookies, oversized or malformed DTOs, stale summaries and unknown service types. Responses are `private, no-store`.

Required server-only configuration: `CORE_TRANSPORT_ENABLED=1`, exact `CORE_PUBLIC_ORIGIN`, exact HTTPS `CORE_API_ORIGIN`, private IPv4 `CORE_PRIVATE_ADDRESS`, and protected mTLS credentials supplied through systemd `CREDENTIALS_DIRECTORY` as `core-client.key`, `core-client.crt`, and `core-server-ca.pem`. No credentials belong in GitHub or public environment examples.

This candidate does not issue a login session. Core must already have issued a valid `__Host-phx-session` cookie on the NOVA origin; the existing optional account link alone does not prove that this same-origin session bootstrap is deployed. Until then the API returns a safe unauthenticated/unavailable state. No member roster, student profile, guardian edit, Consent write, or family mutation route is exposed in this phase.


## First-party Session status/logout candidate

Two additional same-origin routes are implemented:

- `GET /session` returns only `{ "authenticated": true|false }`, backed by Core's first-party session resolver.
- `POST /logout` requires same-origin Origin and the existing opaque session cookie; Core revokes the session and the BFF forwards only the canonical `__Host-phx-session` clearing cookie.

Both routes use the fixed private Core origin and mTLS transport. The browser checks session status before requesting family data and clears family state on logout, page hiding, expiry or authorization denial.

**Login issuance is not yet implemented in the current Core candidate.** Its first-party session handler currently exposes `/session` and `/logout`; the Core integration test explicitly expects `/login` and the OIDC callback to return 404. Do not use the old OIDC handler or claim that the optional account link creates a NOVA-host session. A first-party password/passkey/MFA challenge handler must be completed and separately reviewed before end-to-end login can be accepted.
