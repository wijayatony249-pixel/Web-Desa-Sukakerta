import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Profil from './pages/Profil'
import Pemerintahan from './pages/Pemerintahan'
import Layanan from './pages/Layanan'
import Potensi from './pages/Potensi'
import {Berita,BeritaDetail} from './pages/Berita'
createRoot(document.getElementById('root')).render(
<BrowserRouter><Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="profil" element={<Profil/>}/><Route path="pemerintahan" element={<Pemerintahan/>}/>
<Route path="layanan" element={<Layanan/>}/><Route path="potensi" element={<Potensi/>}/>
<Route path="berita" element={<Berita/>}/><Route path="berita/:slug" element={<BeritaDetail/>}/>
<Route path="*" element={<Home/>}/></Route></Routes></BrowserRouter>)
