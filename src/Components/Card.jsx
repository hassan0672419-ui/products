import React from "react";
import products from "./products";
import Swal from "sweetalert2";

function Card() {

  const showSuccess = (productTitle) => {
    Swal.fire({
      title: "Order Confirmed 🎉",
      text: `"${productTitle}" has been added successfully!`,
      icon: "success",
      confirmButtonColor: "#22c55e",
      background: "#0f172a",
      color: "#fff",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-purple-100 to-pink-100 p-10">

      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-center mb-14 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
      CRUNCH ZONE
      </h1>

      {/* Product Grid */}
      <div className="flex flex-wrap justify-center gap-12">
        {products.map((product) => (
          <div
            key={product.id}
            className="group relative w-80 bg-white/60 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 hover:-translate-y-5 hover:shadow-purple-300/50"
          >
            
            {/* Top Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

            {/* Image */}
            <div className="overflow-hidden">
              <img
                className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                src={product.pic}
                alt={product.title}
              />
            </div>

            {/* Content */}
            <div className="p-6 relative z-10">
              
              {/* Category Badge */}
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-md">
                {product.category}
              </span>

              <h2 className="text-2xl font-bold text-gray-800 mt-4">
                {product.title}
              </h2>

              <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                {product.description}
              </p>

              {/* Price + Button */}
              <div className="mt-6 flex items-center justify-between">
                <span className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Rs {product.price}
                </span>

                <button
                  onClick={() => showSuccess(product.title)}
                  className="relative px-6 py-2 font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 overflow-hidden transition-all duration-500 hover:scale-110 hover:shadow-lg active:scale-95"
                >
                  Buy Now
                  <span className="absolute inset-0 bg-white opacity-0 hover:opacity-20 transition duration-500 rounded-xl"></span>
                </button>
              </div>
            </div>

            {/* Animated Border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-purple-400 transition-all duration-500 pointer-events-none"></div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;