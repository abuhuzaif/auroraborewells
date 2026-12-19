import type { Metadata } from 'next';
import Home from '@/components/Home';

// Telugu home page: https://auroraborewells.in/te
export const metadata: Metadata = {
  title: 'Aurora Borewell Drillers – హైదరాబాద్‌లో బోర్‌వెల్ డ్రిల్లింగ్',
  description:
    'Aurora Borewell Drillers – Justdial లో 4.7★, 27 ఏళ్ల అనుభవం. హైదరాబాద్‌లో బోర్‌వెల్ డ్రిల్లింగ్, పాత బోర్‌వెల్ రీబోర్, రోబో డ్రిల్లింగ్ 6.5", రూఫ్ కింద 4.5" డ్రిల్లింగ్. ఉచిత కొటేషన్ కోసం కాల్ లేదా WhatsApp చేయండి.',
  alternates: { canonical: '/te', languages: { en: '/', te: '/te', 'x-default': '/' } },
  openGraph: {
    title: 'Aurora Borewell Drillers – హైదరాబాద్‌లో బోర్‌వెల్ డ్రిల్లింగ్',
    description: 'రోబో డ్రిల్లింగ్ 6.5", రూఫ్ కింద 4.5", 6.5" డ్రిల్లింగ్, పాత బోర్ రీబోర్. ఉచిత కొటేషన్ కోసం కాల్ లేదా WhatsApp చేయండి.',
    url: 'https://auroraborewells.in/te',
    locale: 'te_IN',
    type: 'website',
  },
};

export default function Page() {
  return <Home lang="te" />;
}
