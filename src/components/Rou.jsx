import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./Home"
import About from "./About"
import Nav from "./Nav"

//Main

function Rou() {
  return (
    <>
       <Router>
            <Nav/>
            <Routes>
                <Route path="/" element={<Home/>}></Route>
                <Route path="/about" element={<About/>}></Route>
            </Routes>
       </Router>
    </>
  )
}

export default Rou