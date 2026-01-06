import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import HakkimdaBolumu from './components/sections/HakkimdaBolumu';
import YeteneklerBolumu from './components/sections/YeteneklerBolumu';
import ProjelerBolumu from './components/sections/ProjelerBolumu';
import IletisimBolumu from './components/sections/IletisimBolumu';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/hakkimda" element={<HakkimdaBolumu />} />
          <Route path="/yetenekler" element={<YeteneklerBolumu />} />
          <Route path="/projeler" element={<ProjelerBolumu />} />
          <Route path="/iletisim" element={<IletisimBolumu />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;