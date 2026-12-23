import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { DesktopDeviceFrame } from '../components/common/DesktopDeviceFrame';
import { AppRouter } from './router';

export function App() {
  return (
    <ErrorBoundary>
      <DesktopDeviceFrame>
        <BrowserRouter>
          <AppRouter />
          <Toaster position="top-center" richColors closeButton />
        </BrowserRouter>
      </DesktopDeviceFrame>
    </ErrorBoundary>
  );
}

export default App;
