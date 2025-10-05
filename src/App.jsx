import 'bootstrap/dist/css/bootstrap.min.css';
import HomePage from './HomePage';
import AboutUsPage from './AboutUsPage';
import ContactUsPage from './ContactUsPage'
import { Route, Routes } from 'react-router-dom';

// import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/aboutUs" element={<AboutUsPage />} />
            <Route path="/contactUs" element={<ContactUsPage />} />
        </Routes>
      </div>
    </>
  )
}

export default App
