import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import {
  Heart,
  ChevronLeft,
  ChevronRight,
  Star,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

const items = [
  {
    id: 1,
    img: "/dresses1.svg",
    title:
      "JVER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yellow...",
    price: 900,
    oldPrice: null,
    discount: null,
  },
  {
    id: 2,
    img: "/dresses2.svg",
    title:
      "JVER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yellow...",
    price: 900,
    oldPrice: 1300,
    discount: "30% OFF",
  },
  {
    id: 3,
    img: "/dresses3.svg",
    title:
      "JVER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yellow...",
    price: 900,
    oldPrice: null,
    discount: "20% OFF",
  },
  {
    id: 4,
    img: "/dresses4.svg",
    title:
      "JVER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yellow...",
    price: 900,
    oldPrice: 1300,
    discount: "30% OFF",
  },
  {
    id: 5,
    img: "/dresses4.svg",
    title:
      "JVER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yellow...",
    price: 900,
    oldPrice: 1300,
    discount: "30% OFF",
  },
];

export default function SimilarItems() {
  const [liked, setLiked] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="container mx-auto px-4 md:px-12 py-[20px]">
      <div className="relative w-full">
        <div>
          <Image
            src={"Layer_1.svg"}
            alt={"chat 01.svg "}
            width={98}
            height={57}
            priority
          />
        </div>
        <div className="absolute top-8">
          <h3 className="text-xl font-semibold relative inline-block ">
            Rating & Reviews
            <span className="absolute left-0 -bottom-2 w-11 h-[4px] bg-[#BE968E] rounded"></span>
          </h3>
        </div>
      </div>

      {/* Swiper Container */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          prevEl: ".prev-btn",
          nextEl: ".next-btn",
        }}
        spaceBetween={"16px"}
        loop={true}
        breakpoints={{
          0: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        className="pb-12"
      >
        {items.map((item, index) => (
          <SwiperSlide key={item.id}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              // whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              // className="w-[288px] group bg-white mt-[32px]"
              className="w-full md:w-[288px] group bg-white mt-[32px]"
            >
              <div className="border border-[#0000000D] rounded-[20px] h-[268px] p-3">
                <div className="flex justify-between text-[#BE968E]">
                  {/* Discount Badge */}
                  {item.discount && (
                    <div className="flex items-center text-[10px] md:text-[16px] p-[4px] border border-[#0000000D] rounded-[8px]">
                      {item.discount}
                    </div>
                  )}

                  {/* Like Button */}
                  <div className="ml-auto ">
                    <button className="p-[6px] border border-[#0000000D] rounded-[8px] mr-[4px] md:mr-[6px]">
                      <ShoppingBag className="w-5 h-5 " />
                    </button>
                    <button
                      onClick={() => toggleLike(item.id)}
                      className="p-[6px] border border-[#0000000D] rounded-[8px]"
                    >
                      {liked.includes(item.id) ? (
                        <Heart className="text-[#093800] w-5 h-5 fill-[#093800]" />
                      ) : (
                        <Heart className=" w-5 h-5 hover:text-[#093800]" />
                      )}
                    </button>
                  </div>
                </div>
                {/* Image */}
                <div className="flex justify-center my-4">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={197.6}
                    height={198}
                    priority
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mt-[12px] mb-[8px]">
                  {/* Category */}
                  <p className="text-[12px] text-[#545454]">Dresses</p>

                  {/* Rating */}
                  <div className="flex items-center text-xs text-gray-500">
                    <Star className="w-[13.33px] h-[13.33px] text-[#BE968E] fill-[#BE968E]" />
                    <span className="ml-1">4.5</span>
                    <span className="ml-1">(290)</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[10px] md:text-[14px] font-[500] line-clamp-2 mt-[12px]">
                  {item.title}
                </h3>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  {/* Price */}
                  <div className="mt-2 sm:mt-0">
                    <span className="text-base font-[500]">
                      AED {item.price}
                    </span>
                    {item.oldPrice && (
                      <span className="text-[12px] text-[#8A8A8A] line-through ml-0 sm:ml-2">
                        AED {item.oldPrice}
                      </span>
                    )}
                  </div>

                  {/* Colors */}
                  <div className="flex gap-1 mt-3 sm:mt-0">
                    <span className="w-[20px] h-[20px] rounded-full bg-[#BE968E]"></span>
                    <span className="w-[20px] h-[20px] rounded-full bg-[#333333]"></span>
                    <span className="w-[20px] h-[20px] rounded-full bg-[#E8E8E8]"></span>
                    <span className="text-[14px] text-[#020202] font-[500]">
                      +2
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 mt-[32px]">
        <button className="prev-btn w-[50px] h-[50px] flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button className="next-btn w-[50px] h-[50px] flex items-center justify-center rounded-full bg-[#BE968E] text-white hover:bg-[#be968ec2]">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
