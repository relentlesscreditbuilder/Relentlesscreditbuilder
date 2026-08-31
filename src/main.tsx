import { ViteReactSSG, type RouteRecord } from 'vite-react-ssg';
import Layout from './Layout';
import './index.css';

import HomePage from './pages/Home';
import CreditRepairPage from './pages/CreditRepair';
import BusinessFundingPage from './pages/BusinessFunding';
import HowItWorksPage from './pages/HowItWorks';
import TheMethodPage from './pages/TheMethod';
import CreditImpactPage from './pages/CreditImpact';
import ResultsPage from './pages/Results';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import FreeConsultationPage from './pages/FreeConsultation';
import ApplyPage from './pages/Apply';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'credit-repair', element: <CreditRepairPage /> },
      { path: 'business-funding', element: <BusinessFundingPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'the-method', element: <TheMethodPage /> },
      { path: 'credit-impact', element: <CreditImpactPage /> },
      { path: 'results', element: <ResultsPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'free-consultation', element: <FreeConsultationPage /> },
      { path: 'apply', element: <ApplyPage /> },
    ],
  },
];

export const createRoot = ViteReactSSG({ routes });
