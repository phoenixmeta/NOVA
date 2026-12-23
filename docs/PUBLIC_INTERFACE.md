# Public interface

NOVA serves informational GET and HEAD pages. Insights search performs a GET against this website. There is no public JSON service in this candidate.

The optional sign-in anchor is absent when `NOVA_PRIVATE_ACCOUNT_ENTRY_URL` is empty or invalid. Set it only to the approved HTTPS sign-in endpoint on a Phoenix Nova subdomain. The URL must contain no credentials, query string or fragment. Navigation carries no session, return URL, family or student identifier from NOVA. The destination owns authentication, authorization and session cookies.
