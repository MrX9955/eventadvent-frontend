import AppProviders from './context/AppProviders.js';
import AppRouter from './routing/AppRouter.js';

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}