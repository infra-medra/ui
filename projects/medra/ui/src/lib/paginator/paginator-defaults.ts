/**
 * Default `summaryLabelTemplate` of `med-paginator`; recognized by identity so the built-in label can apply
 * `locale` formatting. Internal: shared with components that forward the paginator's summary label.
 */
export function DEFAULT_SUMMARY_LABEL(first: number, last: number, total: number): string {
  return `Showing ${first}-${last} of ${total}`;
}
