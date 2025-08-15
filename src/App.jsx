import { Route, Routes } from "react-router-dom"
import Navbar from "./components/navbar"
import Shop from "./pages/shop"
import Contact from "./components/contact"
function App (){
  return <div>
     <Routes>
      <Route path="/" element = { <Navbar/>}/>
      <Route path="/Shop" element = { <Shop/>}/>
      <Route path="/Contact" element = { <Contact/>}/>
     </Routes>

  </div>
}

export default App