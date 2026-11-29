export interface TreeTableNode<T> {
  readonly data: T;
  readonly children?: readonly TreeTableNode<T>[];
  /** Initial expand state for this node's children. Default `true`. */
  readonly expanded?: boolean;
  /** Marks a node as non-leaf for lazy loading before `children` is populated. */
  readonly leaf?: boolean;
}

export interface TreeTableNodeContextMenuEvent<T> {
  readonly originalEvent: MouseEvent;
  readonly node: TreeTableNode<T>;
}
