import React, {useEffect, useState, } from "react"


function Contect() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      try{
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setData(data);
      }catch (e) {
        console.log(e);
      }
    };
    fetchApi();
  }, []);
  return (
    // <div className='text-9xl text-center text-blue-700'>Contect</div>
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center mb-8">🛒 Product Store</h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white border rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-contain mb-4"
              />
              <h2 className="text-lg font-semibold line-clamp-1">{item.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-2 flex-grow">
                {item.description}
              </p>
              <p className="font-bold text-blue-600 mt-2">${item.price}</p>
              <button className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                Buy Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Contect