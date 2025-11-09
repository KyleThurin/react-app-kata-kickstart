import {BrowserRouter, Routes, Route} from 'react-router-dom';
import SiteHeader from './components/Header/Header';
import SiteFooter from './components/Footer/Footer';
import AboutView from './views/AboutView/AboutView';
import HomeView from './views/HomeView/HomeView';
import './App.css'


function App() {

  return (
    <BrowserRouter>
    <SiteHeader />
    <Routes>
      <Route path='/' element={<HomeView />} />
      <Route path='/about' element={<AboutView /> } />
    </Routes>
    <SiteFooter />
      
    </BrowserRouter>
  )
}

export default App
