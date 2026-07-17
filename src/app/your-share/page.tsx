import type { Metadata } from 'next';
import YourShareClient from './YourShareClient';

export const metadata: Metadata = {
  title: 'Your Share | Miss-ile-Lago',
  description: 'How much of the war has been billed to your household, based on your income.',
};

export default function YourSharePage() {
  return <YourShareClient />;
}
