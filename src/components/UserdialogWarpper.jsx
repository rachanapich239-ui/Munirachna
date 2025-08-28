import { BrowserRouter as Router,Routes, Route, useSearchParams, useNavigate, useParams } from "react-router-dom"
import ListUser from "./ListUser"
import UserDialog from "./UserDialog"

function UserdialogWarpper({user}) {
    const {id} = useParams();
    const navigate = useNavigate();
    const users = user.find((u) => u.id === parseInt(id));
  return (
    <UserDialog
        user = {users}
        onClose = {() => navigate("/")}
    />
  )
}

export default UserdialogWarpper