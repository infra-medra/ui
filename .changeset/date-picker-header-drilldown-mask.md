---
'@medra.dev/ui': minor
---

`med-date-picker`: in the default `navigation="calendar"` mode the day header and the month view's year label are now clickable, so a distant date (such as 06/04/1983) is reached by picking the year, then the month, then the day, as in PrimeNG. The previous/next chevrons are unchanged. Typing into the field now applies an input mask derived from `dateFormat` (digits only, separators inserted automatically, a day or month first digit that cannot start a two-digit value is zero-padded); set `[maskInput]="false"` to keep free-text entry.
