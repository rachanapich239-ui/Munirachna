
function UserDialog({user, onClose}) {
    if (!user) return null;
  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-[0.1] flex justify-center items-center z-50">
        <div className="bg-white rounded-xl p-6 max-w-sm w-full relative shadow-lg">
            <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                onClick={onClose}
            >
                 x
            </button>
            <img src={user.img} alt={user.name} className="w-full h-48 object-cover"/>
            <div className="p-6">
                <h2 className="text-2xl font-blod mb-4">{user.name}</h2>
                <p className="mb-2">Gender: {user.gender}</p>
                <p className="mb-2">Age: {user.age}</p>
                <p className="text-gray-600">More detail about the user can go here.</p>
            </div>
        </div>
    </div>
  )
}

export default UserDialog