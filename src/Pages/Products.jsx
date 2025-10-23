// import React from 'react';
// import WhatWeDo from './WhatWeDo';

// const Products = () => {
//         fetch('/Skill.json')
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//         })
//         .catch(error => console.error('Error loading data:', error));
//         //  const { skillId, skillName, providerName, price, category } = data;

//   return (
//     <>
//       <div className="flex flex-col items-center justify-center text-center px-4 py-10">
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
//             Popular Online Courses
//           </h1>
//           <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto">
//             Proin ac lobortis arcu, a vestibulum augue. Vivamus ipsum neque,
//             facilisis vel mollis vitae, mollis nec ante. 
//             Quisque aliquam dictum condim.
//           </p>
//          {Products.map((product) => (
//   <h2 key={product.id}>Name: {product.name}</h2>
// ))}

//       </div>

//     <WhatWeDo></WhatWeDo>
//   </>

//   );
// };

// export default Products;

import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Products = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/Skill.json")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setProducts(data); 
      })
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  return (
    <>
          <h1 className="mt-20 py-4 text-center text-4xl md:text-5xl font-bold text-primary">
            Popular Online Courses
          </h1>
      <p className="py-2 sm:py-4 text-center px-4 text-base md:text-lg">
          Proin ac lobortis arcu, a vestibulum augue. <br className="hidden sm:block" />
          Vivamus ipsum neque, facilisis vel mollis vitae, mollis nec ante. <br className="hidden sm:block" />
          Quisque aliquam dictum condim.
      </p>
      <div className="container mx-auto px-2 sm:px-4 py-6 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <div key={product.id} className="border rounded-lg border-[#33d2c8] shadow p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow ">
              <img
                src={product.image}
                alt={product.skillName}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              <h2 className="text-lg sm:text-xl font-semibold mb-2">{product.skillName}</h2>
              <p className="text-gray-600 text-sm sm:text-base">Provider: {product.providerName}</p>
              <p className="text-gray-700 font-medium text-sm sm:text-base">Price: ${product.price}</p>
              <p className="text-sm text-blue-600 font-semibold mt-2">{product.category}</p>
              <Link to={`/card-details/${product.skillId}`} className="btn btn-primary mt-4 w-full">View Details</Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
