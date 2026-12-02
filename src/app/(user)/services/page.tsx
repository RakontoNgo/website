import type { Metadata } from 'next';
import PageContainer from '@/components/global/PageContainer';
import ServicesContent from '@/components/services/ServicesContent';

export const metadata: Metadata = {
  title: 'Services & Expertise | Rakonto',
  description:
    'Creative communication, international training, futures workshops and audiovisual storytelling for organisations and cultural initiatives.',
};

export default function ServicesPage() {
  return (
    <PageContainer>
      <ServicesContent />
    </PageContainer>
  );
}
