import { Directive } from '@angular/core';

/**
 * Marker directives for Panel's named content-projection slots. Each one routes
 * `<ng-content select="...">` and lets `PanelComponent` detect, through
 * `contentChild()`, whether the slot was provided: a rich header replaces the
 * `header` heading, and the header actions and footer regions are rendered
 * only with content. Only the panel's own children count. Import each
 * directive wherever its attribute is used, or that content is not shown.
 */
@Directive({ selector: '[medPanelHeader]', standalone: true })
export class PanelHeaderDirective {}

/** Actions shown in the header, before the toggle button; a click on them never toggles the panel. */
@Directive({ selector: '[medPanelIcons]', standalone: true })
export class PanelIconsDirective {}

/** Footer content, shown under the content with a top divider and hidden while the panel is collapsed. */
@Directive({ selector: '[medPanelFooter]', standalone: true })
export class PanelFooterDirective {}
