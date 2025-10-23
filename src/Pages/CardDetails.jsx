
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useLoaderData, useParams } from 'react-router';

const CardDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = data?.find((res) => res.skillId == id);
    setProduct(found);
  }, [id, data]);

  if (!product) {
    return <div className="text-center py-10">Loading...</div>;
  };
  const handleEnroll = () => {
    toast.success("You have successfully enrolled!");
  };

  return (
    <div className="container mx-auto bg-gray-50 flex justify-center py-10">
      <div className="container mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-5xl font-bold mb-3 text-primary">
          {product.skillName}
        </h1>
        <img
          src={product.image}
          alt={product.skillName}
          className="w-full h-[650px] object-cover rounded-xl mb-6"
        />
        
        <p className="text-lg text-gray-700 mb-2">
          <span className="font-semibold">Provider:</span> {product.providerName}
        </p>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Email:</span> {product.providerEmail}
        </p>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Category:</span> {product.category}
        </p>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Rating:</span> ⭐ {product.rating}
        </p>
        <p className="text-gray-600 mb-2">
          <span className="font-semibold">Slots Available:</span> {product.slotsAvailable}
        </p>
        <p className="text-xl font-semibold text-blue-600 mb-4">
          Price: ${product.price}
        </p>

        <p className="text-gray-700 leading-relaxed">
          {product.description}
        </p>

        <div className="mt-6 flex justify-center">
          <button onClick={handleEnroll} className="btn btn-primary px-8">Enroll Now</button>
        </div>
      </div>
    </div>
  );
};

export default CardDetails;
