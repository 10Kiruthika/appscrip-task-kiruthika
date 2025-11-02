import './App.css';
import {HashRouter,Routes,Route} from "react-router-dom"
import Home from "./components/Home"
import Header from "./components/Header"
import Footer from "./components/Footer"

function App() {
  return (
    <HashRouter>
        <Header />
        <Routes>
             <Route path="/" element={<Home/>}/>
        </Routes>
        <Footer />
    </HashRouter>
  );
}

export default App;
