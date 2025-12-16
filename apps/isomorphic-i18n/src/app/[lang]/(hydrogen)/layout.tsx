'use client';
import BerylLiumLayout from '@/layouts/beryllium/beryllium-layout';
import { useIsMounted } from '@hooks/use-is-mounted';

export default function DefaultLayout({
  children,
  params: { lang },
}: {
  children: React.ReactNode;
  params: {
    lang: string;
  };
}) {
  const isMounted = useIsMounted();

  if (!isMounted) {
    return null;
  }

  return <BerylLiumLayout lang={lang}>{children}</BerylLiumLayout>;
}
