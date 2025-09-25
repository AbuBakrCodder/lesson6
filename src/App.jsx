import './App.css';
import About from './components/About';
import Episodes from './components/Episodes';
import Header from './components/Header';
import Navbar from './components/Navbar';
function App() {
  return (
    <div className="sites bg-[#191919]">
      <Navbar/>
      <Header/>
      <Episodes/>
      <About/>
    </div>
  );
}

export default App;