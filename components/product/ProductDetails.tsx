import { useState } from "react";
import { Heart, ShoppingCart, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1);

  const price = 300;
  const total = price * quantity;
  const [selected, setSelected] = useState<string | null>(null);

  const colors = [
    { id: "red", value: "#D90202" },
    { id: "blue", value: "#B8CCDA" },
    { id: "green", value: "#7198C8" },
    { id: "gray", value: "#5D5D5B" },
  ];

  return (
    <section className="container mx-auto px-4 md:px-12 py-[16px] md:py-[40px] grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Left - Product Images */}
      <div>
        {/* Main Image */}
        <div className="relative w-full ">
          <Image
            src="/frame.svg"
            alt="TingTales"
            width={524}
            height={565}
            priority
            className="w-full h-auto"
          />
        </div>

        {/* Thumbnails */}
        <div className="flex gap-3 mt-4">
          <div className="w-1/3 max-w-[169px]">
            <Image
              src="/frame2.svg"
              alt="TingTales"
              width={169}
              height={183}
              className="w-full h-auto"
              priority
            />
          </div>
          <div className="w-1/3 max-w-[169px]">
            <Image
              src="/frame3.svg"
              alt="TingTales"
              width={169}
              height={183}
              className="w-full h-auto"
              priority
            />
          </div>
          <div className="w-1/3 max-w-[169px]">
            <Image
              src="/frame4.svg"
              alt="TingTales"
              width={169}
              height={183}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>

      {/* Right - Product Info */}
      <div>
        {/* Category */}
        <div className="flex justify-between text-[#BE968E]">
          {/* Discount Badge */}
          <p className="py-[8px] px-[16px] border border-[#0000000D] rounded-[32px] text-[14px] font-[600]">
            T-shirt
          </p>

          {/* Like Button */}
          <div className="ml-auto ">
            <button className="p-[6px] border border-[#0000000D] rounded-[8px] mr-[6px]">
              <ShoppingBag className="w-5 h-5 " />
            </button>
            <button className="p-[6px] border border-[#0000000D] rounded-[8px]">
              <Heart className=" w-5 h-5 hover:text-[#093800]" />
            </button>
          </div>
        </div>

        {/* Title */}
        <h2 className="mt-[16px] text-[16px] md:text-[24px] font-[500] text-gray-800 leading-snug">
          J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
        </h2>

        {/* Price */}
        <div className="mt-[8px] flex items-center gap-3">
          <span className="text-[20px] font-[600]">${price.toFixed(2)}</span>
          <span className="text-[16px] font-[600] line-through text-[#8A8A8A]">
            $360.00
          </span>
        </div>
        <p className="text-[12px] font-[400] mt-1">
          This price is exclusive of taxes.
        </p>

        {/* Description */}
        <p className="mt-[16px] pb-[20px] text-[12px] md:text-[14px] font-[400] leading-relaxed border-b border-[#E6E6E6]">
          Lorem ipsum dolor sit, consectetur adipiscing elit, sed diam nonummy
          Lorem ipsum dolor sit amet, diam nonummy.
        </p>

        {/* Selects */}
        <div className="mt-[32px] ">
          <div className="flex flex-col gap-1 w-[299px]">
            <label className="text-sm font-medium">Type</label>
            <select className="border rounded-lg px-3 py-2 text-sm">
              <option>Cotton</option>
              <option>Polyester</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 w-[299px] mt-[24px]">
            <label className="text-sm font-medium">Size</label>
            <select className="border rounded-lg px-3 py-2 text-sm">
              <option>2XL</option>
              <option>XL</option>
              <option>L</option>
            </select>
          </div>
        </div>

        {/* Colors */}
        <div className="mt-[32px]">
          <h4 className="text-[16px] md:text-[20px] font-[500] mb-2">Colors</h4>
          <div className="flex gap-3 ">
            <div className="flex gap-4">
              {colors.map((color) => (
                <div
                  key={color.id}
                  onClick={() => setSelected(color.id)}
                  className={`
            w-[40px] md:w-[60px] h-[40px] md:h-[60px] rounded-full bg-[#F4F7F9] cursor-pointer 
            flex items-center justify-center border-2 transition
            ${selected === color.id ? "border-[#020202]" : "border-transparent"}
          `}
                >
                  <div
                    className="w-[20px] md:w-[32px] h-[20px] md:h-[32px] rounded-full"
                    style={{ backgroundColor: color.value }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quantity */}
        <div className="mt-[32px]">
          <h4 className="text-[16px] md:text-[20px] font-[500] mb-2">
            Quantity{" "}
            <span className="text-[12px] md:text-[14px] font-[400] text-[#8A8A8A]">
              ($300.00 for Piece)
            </span>
          </h4>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            {/* Counter */}
            <div className="flex items-center bg-[#F5F5F5] rounded-[12px] h-[45px] px-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-2 py-2 bg-[#fff] rounded-[12px] cursor-pointer"
              >
                <Minus size={16} />
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-2 py-2 bg-[#fff] rounded-[12px] cursor-pointer"
              >
                <Plus size={16} />
              </button>
            </div>
            {/* Total */}
            <span className="text-lg font-semibold">${total.toFixed(2)}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 bg-[#BE968E] hover:bg-[#be968ea2] text-white px-6 h-[45px] rounded-lg font-medium w-full md:w-auto">
              Add To Cart <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
