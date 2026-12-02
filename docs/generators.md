# Generators

UUID v4 uses `crypto.randomUUID()` with batches of 1–100. Copy individual results or export a TXT file. Passwords use `crypto.getRandomValues()` and rejection sampling, with 8–128 characters and selected character groups. Default length: 24. Results remain in component memory and are not persisted by the application. Clipboard contents may be retained by the operating system. HTTPS or localhost is required for secure-context APIs. No new dependencies.
