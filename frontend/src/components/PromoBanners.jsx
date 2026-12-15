
import React from "react";
import { Link } from "react-router-dom";

import ads1 from "../assets/images/banners/ads1.png";
import ads2 from "../assets/images/banners/ads2.png";
import ads3 from "../assets/images/banners/ads3.png";
import ads4 from "../assets/images/banners/ads4.png";

const banners = [
  {
    id: 1,
    image: ads1,
    link: "/combos/biryani-combo",
  },
  {
    id: 2,
    image: ads3,
    link: "/combos/family-combo",
  },
  {
    id: 3,
    image: ads2,
    link: "/combos/special-offer",
  },
  {
    id: 4,
    image: ads4,
    link: "/combos/mega-combo",
  },
];

const PromoBanners = () => {
  return (
    <section className="w-full px-4 md:px-8 py-5">

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {banners.map((banner) => (
          <Link
            key={banner.id}
            to={banner.link}
            className="block overflow-hidden rounded-2xl group"
          >
            <img
              src={banner.image}
              alt={`Promotional offer ${banner.id}`}
              className="w-full h-52 object-cover rounded-2xl
              transition-transform duration-500
              group-hover:scale-105"
            />
          </Link>
        ))}

      </div>
    </section>
  );
};

export default PromoBanners;
