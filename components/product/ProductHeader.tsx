import Link from "next/link";
import { useState } from "react";
import {
  ChevronRight,
  ShoppingCart,
  Heart,
  Bell,
  User,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";

export default function ProductHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white relative">
      {/* Top Nav */}
      <div className="container mx-auto px-4 md:px-12 flex items-center justify-between h-[91px]">
        <div className="flex">
          {/* Logo */}
          <div className="mr-[42px]">
            <Image
              src="/logo.svg"
              alt="TingTales"
              width={65.95}
              height={51}
              priority
            />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-black">
              Home
            </Link>
            <Link
              href="/category"
              className="hover:text-black flex items-center gap-1"
            >
              <span className="material-icons text-base">apps</span>
              Our Category
            </Link>
            <Link href="/about" className="hover:text-black">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-black">
              Contact Us
            </Link>
            <Link href="/faqs" className="hover:text-black">
              FAQs
            </Link>
          </nav>
        </div>

        {/* Desktop Icons + Lang + User */}
        <div className="hidden md:flex items-center gap-4 text-gray-600 text-sm">
          <ShoppingCart size={20} className="cursor-pointer hover:text-black" />
          <Heart size={20} className="cursor-pointer hover:text-black" />
          <Bell size={20} className="cursor-pointer hover:text-black" />
          <div className="flex items-center gap-1 cursor-pointer">
            <span>EN</span>
            <ChevronRight size={16} />
          </div>
          <User size={20} className="cursor-pointer hover:text-black" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="absolute top-[91px] left-0 w-full bg-white shadow-md z-50 md:hidden">
          <nav className="flex flex-col gap-4 p-6 text-gray-700 font-medium">
            <Link
              href="/"
              className="hover:text-black"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/category"
              className="hover:text-black flex items-center gap-1"
              onClick={() => setMenuOpen(false)}
            >
              <span className="material-icons text-base">apps</span>
              Our Category
            </Link>
            <Link
              href="/about"
              className="hover:text-black"
              onClick={() => setMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="hover:text-black"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/faqs"
              className="hover:text-black"
              onClick={() => setMenuOpen(false)}
            >
              FAQs
            </Link>

            {/* Mobile Icons + Lang + User */}
            <div className="flex items-center gap-6 pt-4 border-t border-gray-200 text-gray-600">
              <ShoppingCart
                size={20}
                className="cursor-pointer hover:text-black"
              />
              <Heart size={20} className="cursor-pointer hover:text-black" />
              <Bell size={20} className="cursor-pointer hover:text-black" />
              <div className="flex items-center gap-1 cursor-pointer">
                <span>EN</span>
                <ChevronRight size={16} />
              </div>
              <User size={20} className="cursor-pointer hover:text-black" />
            </div>
          </nav>
        </div>
      )}

      {/* Page Title Section */}
      <div className="relative h-[193px] w-full">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/bg-header.svg')" }}
        ></div>

        {/* Centered Text */}
        <div className="relative flex items-center justify-center h-full w-full text-center">
          {/* Shadow Text / Outlined Text */}
          <h1
            className="absolute text-[80px] font-[700] select-none text-transparent"
            style={{
              WebkitTextStroke: "1px #0000000D",
            }}
          >
            {/* النص للشاشات الصغيرة */}
            <span className="block sm:hidden">T-shirt</span>
            {/* النص للشاشات المتوسطة والأكبر */}
            <span className="hidden sm:block">Product Details</span>
          </h1>

          <h1 className="relative text-[32px] font-[600] text-[#020202]">
            <span className="block sm:hidden">T-shirt</span>
            <span className="hidden sm:block">Product Details</span>
          </h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 md:px-12">
        <div className=" mt-[16px] h-[56px] bg-[#ECECEC66] rounded-[16px] flex items-center">
          {/* <div className="max-w-[1200px] bg-[#ECECEC66] "> */}
          <nav className="flex items-center font-[500] text-[12px] md:text-[16px] ml-[32px] gap-[2px]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link href="/dashboard" className="hover:underline">
              Our Category
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#8A8A8A]">Product Details</span>
          </nav>
        </div>
      </div>
    </header>
  );
}
