import type { OrgChartNode } from '@medra.dev/ui';

/** Shared demo dataset: a small product company. */
export const COMPANY_CHART: OrgChartNode = {
  label: 'Priya Nandakumar — CEO',
  children: [
    {
      label: 'Marcus Webb — VP Engineering',
      children: [
        {
          label: 'Sofia Reyes — Engineering Lead',
          children: [{ label: 'Devon Park — Backend Engineer' }, { label: 'Aisha Toure — Frontend Engineer' }],
        },
        { label: 'Omar Haddad — QA Lead' },
        { label: 'Vacant — Data Engineer', selectable: false },
      ],
    },
    {
      label: 'Grace Kim — VP Sales',
      children: [{ label: 'Noah Fischer — Account Executive' }],
    },
  ],
};
