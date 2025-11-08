import { AuthProvider } from './AuthContext.js';
import { DataProvider } from './DataContext.js';
import { PageProvider } from './PageContext.js';
import { NotificationProvider } from './NotificationContext.js';
import { ThemeProvider } from './ThemeContext.js';

export default function AppProviders({ children }) {
  return (
    <NotificationProvider>
      <AuthProvider>
        <DataProvider>
          <PageProvider>
            <ThemeProvider>
              {children}
            </ThemeProvider>
          </PageProvider>
        </DataProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}