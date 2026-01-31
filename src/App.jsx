import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/index'
import AboutUs from './pages/aboutus'
import SinchonYouth from './pages/sinchon-youth'
import Piggy from './pages/piggy'
import Strangers from './pages/strangers'
import Coin from './pages/coin'
import FasteriskanAge from './pages/fasteriskan-age'
import AboutFasterisk from './pages/about-fasterisk'
import AboutCho from './pages/about-cho'
import AboutLee from './pages/about-lee'
import AboutHan from './pages/about-han'
import AboutJeong from './pages/about-jeong'
import ScrollToTop from './ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout navVariant="default" showFooter><Home /></Layout>} />
        <Route path="/aboutus" element={<Layout navVariant="default"><AboutUs /></Layout>} />
        <Route path="/sinchon-youth" element={<Layout navVariant="default"><SinchonYouth /></Layout>} />
        <Route path="/piggy" element={<Layout navVariant="default"><Piggy /></Layout>} />
        <Route path="/strangers" element={<Layout navVariant="default"><Strangers /></Layout>} />
        <Route path="/coin" element={<Layout navVariant="default"><Coin /></Layout>} />
        <Route path="/fasteriskan-age" element={<Layout navVariant="default" isTransparent><FasteriskanAge /></Layout>} />
        <Route path="/about-fasterisk" element={<Layout navVariant="back" isTransparent><AboutFasterisk /></Layout>} />
        <Route path="/about-cho" element={<Layout navVariant="back" isTransparent><AboutCho /></Layout>} />
        <Route path="/about-lee" element={<Layout navVariant="back" isTransparent><AboutLee /></Layout>} />
        <Route path="/about-han" element={<Layout navVariant="back" isTransparent><AboutHan /></Layout>} />
        <Route path="/about-jeong" element={<Layout navVariant="back" isTransparent><AboutJeong /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
