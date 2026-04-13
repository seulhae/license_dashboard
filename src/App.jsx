import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import LicenseList from './pages/LicenseList';
import Billing from './pages/Billing';
import Teams from './pages/Teams';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/"         element={<Dashboard />}   />
            <Route path="/licenses" element={<LicenseList />}  />
            <Route path="/billing"  element={<Billing />}      />
            <Route path="/teams"    element={<Teams />}        />
            <Route path="/settings" element={<Settings />}     />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
