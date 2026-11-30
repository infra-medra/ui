export interface ShipmentEvent {
  title: string;
  timestamp: string;
  description: string;
}

export const SHIPMENT_EVENTS: ShipmentEvent[] = [
  {
    title: 'Order placed',
    timestamp: 'Sep 1, 9:12 AM',
    description: 'Order #4821 was created and payment was authorized.',
  },
  {
    title: 'Preparing shipment',
    timestamp: 'Sep 2, 2:47 PM',
    description: 'Items were picked and packed at the warehouse.',
  },
  {
    title: 'Shipped',
    timestamp: 'Sep 3, 8:05 AM',
    description: 'Handed off to the carrier; a tracking number was assigned.',
  },
  {
    title: 'Out for delivery',
    timestamp: 'Sep 5, 7:30 AM',
    description: "On today's delivery vehicle.",
  },
];

export interface ReleaseEvent {
  version: string;
  date: string;
  summary: string;
}

export const RELEASE_EVENTS: ReleaseEvent[] = [
  { version: 'v1.0', date: 'Mar 4', summary: 'First public release.' },
  { version: 'v1.1', date: 'Apr 18', summary: 'Dark mode and keyboard shortcuts.' },
  { version: 'v2.0', date: 'Jul 9', summary: 'New editor and plugin API.' },
];
