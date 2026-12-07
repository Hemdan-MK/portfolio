---
trigger: always_on
---

# Playwright MCP UI Debugging Rules

When debugging UI issues, layout bugs, or runtime frontend behavior, use the **Playwright MCP** tools systematically:

1. **Inspect Console Errors**: Always check browser console logs (`console_messages` / console error output) for uncaught exceptions, React warnings, hydration/render errors, and missing asset errors.
2. **Check Failed Network Requests**: Inspect network requests (`network_requests`) for 4xx/5xx responses, failed font/image loads, or blocked assets.
3. **Take Accessibility Snapshots**: Capture accessibility snapshots (`browser_snapshot`) to verify semantic roles, headings, labels, focus order, and DOM visibility rather than guessing from source code alone.
4. **Prefer Resilient Locators**: When interacting with or asserting on UI elements, prefer `getByRole()` and `getByTestId()` locators over brittle CSS/XPath selectors.
