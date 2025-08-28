import { BrowserRouter as Router, Route, Routes, IDLE_NAVIGATION } from "react-router-dom"
import Home from "../pages/Home"
import Contect from "../pages/Contect"
import User from "../pages/User"
import Nav from "../ui/Nav"
import About1 from "../pages/About1"

function Main() {
  return (
    <div>
      <Router>
        <Nav/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/contect" element={<Contect/>} />
          <Route path="/user" element={<User/>} />
          <Route path="/about" element={<About1/>} />
        </Routes>
      </Router>
    </div>
  )
}

export default Main