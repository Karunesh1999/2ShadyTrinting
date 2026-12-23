import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { DesktopDeviceFrame } from '../components/common/DesktopDeviceFrame';
import { AiAssistant } from '../components/common/AiAssistant';
import { AppRouter } from './router';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <ErrorBoundary>
      <DesktopDeviceFrame>
        <BrowserRouter>
          <ScrollToTop />
          <AppRouter />
          <AiAssistant />
          <Toaster position="top-center" richColors closeButton />
        </BrowserRouter>
      </DesktopDeviceFrame>
    </ErrorBoundary>
  );
}

export default App;
