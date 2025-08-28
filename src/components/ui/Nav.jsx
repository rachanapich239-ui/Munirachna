import {NavLink} from "react-router-dom"

function Nav() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                {/* {Lodo and Brand} */}
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold text-white">Brand</h1>
                    </div>

                </div>
                {/* {Desktop Navigatetion} */}
                <div className="hidden md:block ml-10">
                    <div className="flex space-x-4">
                        <NavLink to={"/"}>
                            <a href="#"
                               className="text-white hover:bg-blue-700 py-2 px-3 rounded-md text-sm font-medium transition duration-200"
                            >
                                Home
                            </a>
                        </NavLink>
                        <NavLink to={"/user"}>
                            <a href="#"
                               className="text-white hover:bg-blue-700 py-2 px-3 rounded-md text-sm font-medium transition duration-200"
                            >
                                User
                            </a>
                        </NavLink>
                        <NavLink to={"/contect"}>
                            <a href="#"
                               className="text-white hover:bg-blue-700 py-2 px-3 rounded-md text-sm font-medium transition duration-200"
                            >
                                Contects
                            </a>
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Nav