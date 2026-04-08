# QA Status

The issues previously listed in this file have been addressed in code.

## Fixed

- Transactions are expense-only now; the unused income path was removed from the model, store, stats, and add-transaction flow.
- Amount validation now rejects malformed values and more than two decimal places.
- Date validation now blocks invalid and future dates before save.
- The add-transaction modal now opens from a root stack, so dismissing it returns the user to the originating tab.
- Transactions are now stored per user instead of under one global key.
- Profile updates now reject duplicate emails already used by another account.
- Auth, theme, category, and transaction flows now handle storage failures and surface screen-level errors instead of assuming success.
- Home now renders an empty state when there are no transactions.
- Currency formatting now preserves cents.
- Balances now renders its currency list from data instead of a single hardcoded row.
- Header/title/icon/card/profile visual mismatches called out in the report were updated to better match the reference screenshots.
- README now includes a screenshots section.
- The dead-code and type-safety issues called out in the report were cleaned up, and the profile screen was split into smaller components.

## Open Questions

- The repository still stores screenshots under `qa/actual/` and `qa/reference/`, while the original prompt referenced `qa/screenshots/actual/` and `qa/screenshots/reference/`.
- There is still no provided screenshot for `Add Transaction`, so its visual match against a reference cannot be verified from the repo assets alone.
- The reference `Edit profile` screenshot does not show a `Sign Out` action. The app still includes it because sign-out is a supported feature; confirm whether that difference is intended.
