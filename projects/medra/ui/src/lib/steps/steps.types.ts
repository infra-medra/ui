import type { StepState } from './steps.styles';

export interface StepItem {
  readonly label: string;
  readonly disabled?: boolean;
  /** Id of the element this step shows, rendered as `aria-controls` on an interactive step. */
  readonly controls?: string;
}

/** Context of a `stepTemplate`, which replaces a step's circle and label. */
export interface StepTemplateContext {
  /** The step item. */
  $implicit: StepItem;
  /** Position of the step. */
  index: number;
  /** `completed` before the active step, `active`, or `upcoming` after it. */
  state: StepState;
  /** Whether the step is disabled. */
  disabled: boolean;
}
