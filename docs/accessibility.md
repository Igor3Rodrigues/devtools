# Accessibility and UX — Stage 14

Adds a skip link, main landmark, route focus, Escape handling, sidebar disclosure relationship, live result count, localized labels, keyboard preview access, shared focus and responsive styles. Mobile navigation expands in document flow instead of using a modal overlay. No new dependencies.

## Manual acceptance checklist
- At 320, 375, 768 and 1280 CSS pixels, check all nine tools for page overflow, clipping and readable controls.
- Tab and Shift+Tab through navigation, tools and controls; activate skip link and check route focus. Open mobile menu and close with Escape.
- Check light, dark, system, forced colors and reduced motion; verify contrast with a contrast checker.
- With NVDA or another screen reader, verify landmarks, search count, errors and results in both languages.
- Check Markdown preview scrolling, file input, QR and downloads. Test 200% zoom.

Automated DOM tests do not establish WCAG 2.2 AA conformance. Browser and assistive technology checks remain necessary.
