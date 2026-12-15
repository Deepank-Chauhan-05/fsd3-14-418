import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-lg font-semibold">Loading products...</p>;
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Product Catalog
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{product.title}</h2>
              <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                {product.description}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xl font-bold text-blue-600">${product.price}</span>
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                ★ {product.rating}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
