import {userState} from "react"
import {Link} from "react-router-dom";
import UserDialog from "./UserDialog";

function ListUser({data}) {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-clos-3 lg:grid-cols-4 gap-6">
        {data.map((item) => (
            <Link
                key = {item.id}
                to = {`/user/${item.id}`}  //dynamic router
                className="block max-w-sm mx-auto bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >

                <div className="p-4">
                    <h2 className="text-xl font-bold mb-2 text-gray-800">
                        Name: {item.name}
                    </h2>
                    <p className="text-gray-600 mb-2">Gender: {item.gender}</p>
                    <p className="text-gray-600">Ahe: {item.age}</p>
                </div>
            </Link>
        ))}

    </div>
  )
}

export default ListUser