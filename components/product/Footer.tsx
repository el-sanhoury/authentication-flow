import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MessageCircle,
  Send,
} from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-[#131212] text-gray-200 py-10 px-6 md:px-12 lg:px-15">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/kids.svg')" }}
      ></div>

      {/* Overlay Color */}
      <div
        className="absolute inset-0 z-0"
        style={{ backgroundColor: "#020202B2" }}
      ></div>

      {/* Footer Content */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2">
            <Image
              src="/logo1.svg"
              alt="TingTales"
              width={65.95}
              height={51}
              priority
            />
          </div>
          <p className="leading-relaxed mt-[16px] text-[14px] font-[500]">
            Ipsam in eos qui consequatur ab cum maxime.Soluta dolor quae Ipsam
            in eos qui consequatur ab .Soluta dolor quae Ipsam in eos
            quconsequatur ab cum maxime.Soluta dolor quae
          </p>
        </div>

        {/* Let Us Help */}
        <div>
          <h3 className="text-[24px] font-[600]">Let Us Help</h3>
          <ul className="space-y-2 text-[14px] font-[500] mt-[24px]">
            <li>
              <a href="#">My Account</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
            <li>
              <a href="#">Categories</a>
            </li>
            <li>
              <a href="#">All Products</a>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="text-[24px] font-[600]">Policies</h3>
          <ul className="space-y-2 text-[14px] font-[500] mt-[24px]">
            <li>
              <a href="#" className="hover:text-white">
                Refund Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Cancellation Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Terms and Conditions
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Send Email */}
        <div>
          <h3 className="text-[24px] font-[600]">Send Email</h3>
          <form className="flex items-center mb-4 bg-white rounded-[12px] h-[52px] mt-[24px]">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-3 rounded-l-md text-sm text-black focus:outline-none"
            />
            <button
              type="submit"
              className="bg-red-400 hover:bg-red-500 text-white flex items-center justify-center rounded-[12px] h-[45px]  w-[135px] mr-[5px] "
            >
              Send
            </button>
          </form>

          <h5 className="text-sm mb-2 text-[16px] font-[600]">Follow Us</h5>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white">
              <MessageCircle className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-white">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
