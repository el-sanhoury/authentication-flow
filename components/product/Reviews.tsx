import { Star } from "lucide-react";
import Image from "next/image";

const reviews = [
  {
    id: 1,
    name: "Alex Daewn",
    rating: 5,
    comment:
      "Lorem ipsum dolor sit, consectetur adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy dolor sit.",
    date: "4 months ago",
  },
  {
    id: 2,
    name: "Alex Daewn",
    rating: 4,
    comment:
      "Lorem ipsum dolor sit, consectetur adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy dolor sit.",
    date: "4 months ago",
  },
  {
    id: 3,
    name: "Alex Daewn",
    rating: 3,
    comment:
      "Lorem ipsum dolor sit, consectetur adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy dolor sit.",
    date: "4 months ago",
  },
  {
    id: 4,
    name: "Alex Daewn",
    rating: 5,
    comment:
      "Lorem ipsum dolor sit, consectetur adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy dolor sit.",
    date: "4 months ago",
  },
];

export default function Reviews() {
  return (
    <section className="container mx-auto px-4 md:px-12 py-[20px]">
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

      {/* Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 items-center">
        <div className="flex items-end justify-center md:justify-start">
          <span className="text-[120px] font-[500]">4,5</span>
          <span className="text-[24px] font-[500] text-[#B0B0B0] relative -top-6">
            /5
          </span>
        </div>

        {/* Rating bars */}
        <div className="flex flex-col gap-2">
          {[5, 4, 3, 2, 1].map((star, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-[20px] text-[#545454"
            >
              <Star className="w-[13.33px] h-[13.33px] text-[#BE968E] fill-[#BE968E]" />
              <span>{star}</span>
              <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#BE968E] h-full"
                  style={{
                    width:
                      star === 5
                        ? "67%"
                        : star === 4
                        ? "15%"
                        : star === 3
                        ? "6%"
                        : star === 2
                        ? "3%"
                        : "9%",
                  }}
                ></div>
              </div>
              <span>
                {star === 5
                  ? "%67"
                  : star === 4
                  ? "%15"
                  : star === 3
                  ? "%6"
                  : star === 2
                  ? "%3"
                  : "%9"}
              </span>
            </div>
          ))}
        </div>

        {/* Total Reviews */}
        <div className="hidden md:flex flex-col items-start md:items-end ">
          <span className="text-[#545454] font-[400]">Total Reviews</span>
          <span className="text-[60px] font-[600] mb-[14px]">3.0K</span>
          <button className="px-[32px] py-[16px] bg-[#BE968E] text-white rounded-[12px] flex">
            <span className="mr-[6px]">Add Comment</span>
            <Image
              src={"chat 01.svg"}
              alt={"chat 01.svg "}
              width={24}
              height={24}
              priority
            />
          </button>
        </div>
      </div>

      {/* Reviews List */}
      <div className="">
        {reviews.map((r) => (
          <div key={r.id} className=" border-b border-[#F4F7F9] last:border-b-0 py-[20px] md:py-[32px]">
            {/* User + rating */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <h2 className="text-[14px] md:text-[20px] font-[600] mr:1 md:mr-2">{r.name}</h2>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={16.66}
                    className={
                      i <= r.rating
                        ? "text-[#BE968E] fill-[#BE968E]"
                        : "text-[#B0B0B0] fill-[#B0B0B0]"
                    }
                  />
                ))}
              </div>
              <span className="text-[10px] md:text-[14px] font-[500] text-gray-500">
                {r.date}
              </span>
            </div>

            <p className="text-[12px] md:text-[16px] font-[400] text-[#020202] leading-relaxed">
              {r.comment}
            </p>
          </div>
        ))}
      </div>

      {/* View more */}
      <div className="flex justify-center mt-[24px]">
        <button className="p-[16px] bg-[#F5F5F5] rounded-[12px] text-sm text-[#BE968E] text-[14px] font-[600]">
          View More Comments
        </button>
      </div>
    </section>
  );
}
