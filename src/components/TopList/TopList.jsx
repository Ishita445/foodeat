import React from "react";
import Image1 from "../../assets/3.png";
import Image2 from "../../assets/4.png";
import Image3 from "../../assets/5.png";

const FoodData = [
  {
    image: Image1,
    rating: "⭐⭐⭐⭐⭐",
    price: "$9.99",
    name: "Grilled Tofu Salad",
    desc: "Fresh greens topped with grilled tofu, cherry tomatoes, cucumber, and sesame dressing.",
  },
  {
    image: Image2,
    rating: "⭐⭐⭐⭐⭐",
    price: "$8.99",
    name: "Garden Fresh Veggie Salad",
    desc: "Crisp lettuce, carrots, bell peppers, corn, and olives with vinaigrette.",
  },
  {
    image: Image3,
    rating: "⭐⭐⭐⭐⭐",
    price: "$11.99",
    name: "Chicken Protein Salad",
    desc: "Grilled chicken with fresh greens, avocado, and creamy dressing.",
  },
];

const TopList = () => {
  return (
    <div className="container py-14">

      {/* header section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-semibold">Top Salads</h1>
        <p>Healthy and delicious salad choices</p>
      </div>

      {/* card section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {FoodData.map((item, index) => (
          <div
            key={index}
            className="bg-white/50 p-5 lg:p-6 rounded-3xl hover:scale-110 transition duration-300"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-60 sm:w-40 lg:w-[240px] mx-auto object-cover rounded-full img-shadow"
            />

            <div className="space-y-2 text-center mt-4">
              <p className="text-red-500">{item.rating}</p>
              <p className="text-lg font-semibold">{item.name}</p>
              <p className="text-sm text-gray-600">{item.desc}</p>
              <p className="text-lg font-semibold">{item.price}</p>

              {/* optional button */}
              <button className="primary-btn w-full mt-2">
                Add to Cart
              </button>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default TopList;