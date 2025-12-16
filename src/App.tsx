import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CustomerApp from './pages/CustomerApp';
import KitchenPanel from './pages/KitchenPanel';
import AdminPanel from './pages/AdminPanel';
import QRGenerator from './pages/QRGenerator';
import TestPage from './pages/TestPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomerApp />} />
        <Route path="/kitchen" element={<KitchenPanel />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/qr" element={<QRGenerator />} />
        <Route path="/test" element={<TestPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

