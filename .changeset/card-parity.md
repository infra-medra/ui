---
"@medra.dev/ui": minor
---

Card: new `titleLevel` input (`CardTitleLevel`, 2–6, default 3) sets the heading level of the `title` heading. New `headerClass`, `bodyClass` and `footerClass` inputs merge classes into each region. `medCardHeader` content is now wrapped in a header region, and the header and footer regions are rendered only when their content is projected, so a card without a footer no longer carries an empty footer element. The regions are detected through `CardHeaderDirective` and `CardFooterDirective`: without the directive imported, `medCardHeader` or `medCardFooter` content is no longer shown (the header used to render without it), so import them wherever those attributes are used. Only the card's own slots count, so a nested card's header or footer no longer draws an empty region in the outer card.
