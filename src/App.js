import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import './Style.css';
import Notfound from './pages/Notfound';
import Home from './pages/Home';
import Layout from './Layout';
import About from './pages/About';
import HuntiveModels from './pages/HuntiveModels';
import GameChanger from './pages/GameChanger';
import FIndDealer from './pages/FIndDealer';
import Shop from './pages/Shop';
import Gallery from './pages/Gallery';
import Accessories from './pages/Accessories';
import ContactUs from './pages/Contact';

const RouteChangeTracker = () => {
    const location = useLocation();

    useEffect(() => {
        NProgress.configure({ showSpinner: true, speed: 500 });
        NProgress.start();

        const timer = setTimeout(() => {
            NProgress.done();
        }, 500);

        return () => {
            clearTimeout(timer);
        };
    }, [location]);

    return null;
};

function App() {
    return (
        <>
            <BrowserRouter>
                <RouteChangeTracker />
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/huntive-models" element={<HuntiveModels />} />
                        <Route path="/game-changer" element={<GameChanger />} />
                        <Route path="/find-dealer" element={<FIndDealer />} />
                        <Route path="/shop-parts" element={<Shop />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/accessories" element={<Accessories />} />
                        <Route path="/contact" element={<ContactUs />} />
                    </Route>
                    <Route path="/*" element={<Notfound />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
