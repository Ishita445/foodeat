import React from "react";
import BannerImg from "../../assets/2.png";

const Banner = () => {
  return (
    <>
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* img section */}
          <div className="flex justify-center items-center">
            <img src={BannerImg} alt="Delicious food" />
          </div>

          {/* text section */}
          <div className="flex flex-col justify-center">

            <h1 className="text-4xl font-semibold">
              Food Is Always Good
            </h1>

            <p className="py-4 font-semibold">
              We serve fresh, high-quality meals made with passion and care.
              Whether you're dining in or ordering takeaway, every bite is
              crafted to give you the best taste and experience.
            </p>

          </div>
        </div>
      </div>
    </>
  );
};

export default Banner