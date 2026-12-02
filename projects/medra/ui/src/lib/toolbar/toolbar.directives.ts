import { Directive } from '@angular/core';

/**
 * Marker directives for Toolbar's named content-projection slots
 * (`<div medToolbarStart>`/`<div medToolbarCenter>`/`<div medToolbarEnd>`) —
 * same trivial-marker pattern as Card's header/footer directives, used to
 * route `<ng-content select="...">`.
 *
 * `ToolbarCenterDirective` is also how the toolbar detects centre content: the
 * centre region is rendered only when it finds one, so import it wherever
 * `medToolbarCenter` is used, or the centre content is not shown.
 */
@Directive({ selector: '[medToolbarStart]', standalone: true })
export class ToolbarStartDirective {}

@Directive({ selector: '[medToolbarCenter]', standalone: true })
export class ToolbarCenterDirective {}

@Directive({ selector: '[medToolbarEnd]', standalone: true })
export class ToolbarEndDirective {}
