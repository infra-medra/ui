/** One recipe of the DataView docs demos (original sample data). */
export interface DemoRecipe {
  readonly title: string;
  readonly cuisine: string;
  readonly minutes: number;
}

/** Twelve recipes; the first six are the featured set most DataView demos use. */
export const DEMO_RECIPES: readonly DemoRecipe[] = [
  { title: 'Lentil soup', cuisine: 'Turkish', minutes: 40 },
  { title: 'Avocado toast', cuisine: 'Californian', minutes: 10 },
  { title: 'Beef ragù', cuisine: 'Italian', minutes: 180 },
  { title: 'Mushroom risotto', cuisine: 'Italian', minutes: 45 },
  { title: 'Chicken tikka', cuisine: 'Indian', minutes: 60 },
  { title: 'Miso ramen', cuisine: 'Japanese', minutes: 50 },
  { title: 'Greek salad', cuisine: 'Greek', minutes: 15 },
  { title: 'Pad thai', cuisine: 'Thai', minutes: 30 },
  { title: 'Fish tacos', cuisine: 'Mexican', minutes: 25 },
  { title: 'Shakshuka', cuisine: 'Tunisian', minutes: 35 },
  { title: 'Banana pancakes', cuisine: 'American', minutes: 20 },
  { title: 'Seafood paella', cuisine: 'Spanish', minutes: 70 },
];

/** The first six recipes. */
export const FEATURED_RECIPES: readonly DemoRecipe[] = DEMO_RECIPES.slice(0, 6);
