import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import ListUser from "./ListUser"
import UserdialogWarpper from "./UserdialogWarpper"
import img1 from '../assets/img/1.png'
import img2 from '../assets/img/2.png'
import img3 from '../assets/img/3.png'
import img4 from '../assets/img/4.png'

function NewMain() {
  const user = [
    {
      id: 1,
      name: "Jhon",
      gender: "male",
      age: 20,
      img: img1
    },
    {
      id: 2,
      name: "Jhon",
      gender: "male",
      age: 20,
      img: img2
    },
    {
      id: 3,
      name: "Jhon",
      gender: "male",
      age: 20,
      img: img3
    },
    {
      id: 4,
      name: "Jhon",
      gender: "male",
      age: 20,
      img: img4
    }
  ]
  return (
    <div>
      <Router>
        <ListUser data={user}/>
        <Routes>
          <Route path="/user/:id" element={<UserdialogWarpper user={user}/> } >
          </Route>
        </Routes>
      </Router>
    </div>
  )
}

export default NewMain