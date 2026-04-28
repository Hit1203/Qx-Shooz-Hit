import React from "react";
import { FiArrowRight } from "react-icons/fi";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import "swiper/css/navigation";
import { Autoplay, Pagination } from "swiper/modules";

function Home() {
  return (
    <div className="mt-37">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        // navigation={true}
        modules={[Autoplay, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          {/* div 1 home page */}
          <div className="flex bg-black relative">
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=180%20180w%2075h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=360%20360w%20150h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=540%20540w%20225h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=720%20720w%20300h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=900%20900w%20375h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=1080%201080w%20450h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=1296%201296w%20540h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=1512%201512w%20630h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553&width=1728%201728w%20720h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-1.png?v=1731045553%201948w%20812h"
              alt="Hero Image"
              className="w-full h-150 opacity-55"
            />
            <div className="absolute mt-30 right-40  text-white">
              <h1>STEP INTO STYLE</h1>
              <h2 className="text-6xl font-bold mt-5 mb-5 ">
                Discover The Latest <br />
                Trends In Footwear
              </h2>
              <p className="text-2xl mt-10 mb-10">
                From classic sneakers to trendy boots our <br />
                collection has something for everyone.
              </p>
              <button className=" flex gap-2.5 px-3 py-2 bg-red-900 ">
                SHOP NOW <FiArrowRight className="mt-1.5" />
              </button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="flex bg-black relative">
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=180%20180w%2075h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=360%20360w%20149h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=540%20540w%20224h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=720%20720w%20298h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=900%20900w%20373h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=1080%201080w%20448h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=1296%201296w%20537h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=1512%201512w%20627h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552&width=1728%201728w%20716h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-2.png?v=1731045552%201940w%20804h"
              className="w-full h-150 opacity-55"
            />
            <div className="absolute mt-30 right-40  text-white">
              <h1>ELEVATE YOUR LOOK</h1>
              <h2 className="text-6xl font-bold mt-5 mb-5 ">
                Find The Perfect Pair <br />
                Of Shoes To Complete.
              </h2>
              <p className="text-2xl mt-10 mb-10">
                Explore our wide range of style, colors, and <br />
                materials to find the perfect shoes for any Occasion.
              </p>
              <button className=" flex gap-2.5 px-3 py-2 bg-red-900 ">
                SHOP NOW <FiArrowRight className="mt-1.5" />
              </button>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="flex bg-black relative">
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=180%20180w%2075h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=360%20360w%20149h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=540%20540w%20224h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=720%20720w%20298h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=900%20900w%20373h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=1080%201080w%20448h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=1296%201296w%20537h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=1512%201512w%20627h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552&width=1728%201728w%20716h,%20//qx-shooz.myshopify.com/cdn/shop/files/banner-3.png?v=1731045552%201940w%20804h"
              className="w-full h-150 opacity-55"
            />
            <div className="absolute mt-30 left-30  text-white">
              <h1>COMFORT MEETS FASHION</h1>
              <h2 className="text-6xl font-bold mt-5 mb-5 ">
                Discover Shoes That Look
                <br />
                Great And Feel Even Better.
              </h2>
              <p className="text-2xl mt-10 mb-10">
                Oue Colletion features comfortable and Stylish footwear <br />
                designed to keep your feet happy all day long.
              </p>
              <button className=" flex gap-2.5 px-3 py-2 bg-red-900 ">
                SHOP NOW <FiArrowRight className="mt-1.5" />
              </button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* page 2 */}
      <div className="flex">
        <div className="relative mt-18 justify-center  flex w-120 h-70 ml-10 mb-15 gap-10">
          <div className="absolute text-black left-15 mt-15">
            <h1 className="font-semibold">TRANDING</h1>
            <p className="font-bold text-3xl mt-4 mb-4">
              Men <br /> Collections
            </p>
            <button className="underline text-orange-900">SHOP NOW</button>
          </div>
          <img
            src="https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-1.png?v=1731045511&width=1920"
            alt=""
            className=""
          />
        </div>

        <div className="relative mt-18 justify-center  flex w-120 h-70 ml-10 mb-15 gap-10">
          <div className="absolute text-black left-15 mt-15">
            <h1 className="font-semibold">LATEST</h1>
            <p className="font-bold text-3xl mt-4 mb-4">
              Women <br /> Collections
            </p>
            <button className="underline text-orange-900">SHOP NOW</button>
          </div>
          <img
            src="https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-3.png?v=1731045510&width=1920"
            alt=""
          />
        </div>

        <div className="relative mt-18 justify-center  flex w-120 h-70 ml-10 mb-15 mr-10 gap-10">
          <div className="absolute text-black left-15 mt-15">
            <h1 className="font-semibold">COMFORT</h1>
            <p className="font-bold text-3xl mt-4 mb-4">
              Kid <br /> Collections
            </p>
            <button className="underline text-orange-900">SHOP NOW</button>
          </div>
          <img
            src="https://qx-shooz.myshopify.com/cdn/shop/files/grid-three-2.png?v=1731045516&width=1920"
            alt=""
          />
        </div>
      </div>

      {/* page 3 */}
      <div className=" justify-center ">
        <div className="justyfy-center text-center mb-5">
          <h1>THE LATEST TRENDS IN ATHLETIC FOOTWEAR</h1>
        </div>
        <div className="justyfy-center text-center mb-15 text-6xl">
          <p>
            <b>Sneakers & Kicks</b>
          </p>
        </div>
        <div className="flex justify-center gap-5 mb-10 ">
          <button>FEATURED</button>
          <button>BEST SELLERS</button>
          <button>NEW ARRIVALS</button>
        </div>
      </div>

      {/* page 4 */}
      <div className="flex justify-center gap-10 mb-10 ">
        {/* shoe 1 */}
        <div className="flex flex-col group">
          <div className="w-full h-70 ">
            <a href="">
              <img
                className="h-80 w-80 object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=360"
                alt=""
              />
            </a>
          </div>
          <div className="flex flex-col w-full h-full">
            <h1 className="mt-10 font-semibold">$25.00</h1>
            <a
              className="text-xl md:text-2xl mt-1  hover:text-[#bb1c34] leading-tight"
              href=""
            >
              Classic White Tennis Sneakers
            </a>
            <a className="text-zinc-400 mt-1 hover:text-black" href="">
              SportyFeet
            </a>
          </div>
        </div>

        {/* shoe 2 */}
        <div className="flex flex-col group">
          <div className="w-full h-70 ">
            <a href="">
              <img
                className="h-80 w-80 object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-15_eeedf8cf-f93a-488c-9c0b-e62716ede97c.jpg?v=1731315192&width=720"
                alt=""
              />
            </a>
          </div>
          <div className="flex flex-col w-full h-full">
            <h1 className="mt-10 font-semibold">$25.00</h1>
            <a
              className="text-xl md:text-2xl mt-1  hover:text-[#bb1c34] leading-tight"
              href=""
            >
              Waterproof Hiking Boots
            </a>
            <a className="text-zinc-400 mt-1 hover:text-black" href="">
              TrailGear
            </a>
          </div>
        </div>
        {/* shoe 3 */}
        <div className="flex flex-col group">
          <div className="w-full h-70 ">
            <a href="">
              <img
                className="h-80 w-80 object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=720"
                alt=""
              />
            </a>
          </div>
          <div className="flex flex-col w-full h-full">
            <h1 className="mt-10 font-semibold">$21.00</h1>
            <a
              className="text-xl md:text-2xl mt-1  hover:text-[#bb1c34] leading-tight"
              href=""
            >
              Classic Leather Sneakers
            </a>
            <a className="text-zinc-400 mt-1 hover:text-black" href="">
              Urban Step
            </a>
          </div>
        </div>

        {/* shoe 4 */}
        <div className="flex flex-col group">
          <div className="w-full h-70 ">
            <a href="">
              <img
                className="h-80 w-80 object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-7_bf9fee80-650d-4775-a219-0eaccf66d47b.jpg?v=1731311538&width=720"
                alt=""
              />
            </a>
          </div>
          <div className="flex flex-col w-full h-full">
            <h1 className="mt-10 font-semibold">$25.00</h1>
            <a
              className="text-xl md:text-2xl mt-1  hover:text-[#bb1c34] leading-tight"
              href=""
            >
              High-Top Canvas Sneakers
            </a>
            <a className="text-zinc-400 mt-1 hover:text-black" href="">
              TrendyFeet
            </a>
          </div>
        </div>
      </div>

      {/* page 5 */}
      <div className="flex relative">
        <img
          className="w-full h-auto min-h-75 object-cover"
          src="https://qx-shooz.myshopify.com/cdn/shop/files/wide-banner.png?v=1731045552"
          alt=""
        />
        <div className="w-full flex flex-col absolute inset-0 md:mt-35 px-4 md:px-0 items-center md:items-end justify-center md:justify-start">
          <h1 className="md:right-35 md:absolute text-xs md:text-base">
            COMFORT MEETS FASHION
          </h1>
          <h2 className="md:right-35 md:absolute md:mt-10 font-semibold text-2xl md:text-5xl text-center md:text-right mt-2">
            Discover shoes that look great
            <br className="hidden md:block" /> and feel even better
          </h2>
          <p className="md:right-35 md:absolute md:mt-45 text-center md:text-right mt-4 max-w-md hidden sm:block">
            Our collection features comfortable and stylish footwear designed to
            keep your feet happy all day long.
          </p>
          <button className="flex md:absolute md:right-35 md:mt-60 font-semibold bg-[#bb1c34] text-white py-2 px-6 hover:bg-black items-center gap-2 mt-6">
            SHOP NOW <FiArrowRight className="mt-1.5" />
          </button>
        </div>
      </div>
      <div className="bg-linear-to-r from-green-700 via-orange-500 to-red-500 text-white text-lg sm:text-md py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[scroll_15s_linear_infinite]">
          {/* First copy */}
          <div className="flex">
            <span className="mx-6">
              Enjoy 20% off your entire order with the code SHOEFRESH20
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">
              Get 15% off your first purchase when you sign up for our
              newsletter.
            </span>
          </div>

          {/* Second copy (important) */}
          <div className="flex">
            <span className="mx-6">•</span>
            <span className="mx-6">
              Buy one pair of shoes, get the second pair 50% off. Use code
              BOGO50
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">
              Get 15% off your first purchase when you sign up for our
              newsletter. Use code NEWSHOES15
            </span>
          </div>
        </div>
        <style>
          {`
                    @keyframes scroll {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                `}
        </style>
      </div>

      {/* page 6 */}
      <div className=" justify-center ">
        <div className="justyfy-center text-center mb-5 mt-20  text-shadow-gray-600">
          <h1>STYLISH AND COMFORTABLE FOR EVERY SEASON</h1>
        </div>
        <div className="justyfy-center text-center mb-10 text-6xl">
          <p>
            <b>Boots & Booties</b>
          </p>
        </div>
        <div className="flex justify-center   text-align-center text-xl text-shadow-gray-700 ">
          <p>Check out our collection of the top New Products</p>
        </div>
        <div className="flex justify-center mb-10 text-align-center text-xl ">
          <p>that encourage conversion.</p>
        </div>
      </div>

      {/* page 7 */}
      <div className="flex flex-wrap justify-center items-center gap-5 mt-10 px-4 mb-20">
        {/* card1 */}
        <a
          href=""
          className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.25rem)]"
        >
          <div className="flex flex-col group text-center justify-center items-center relative">
            <img
              className="w-full h-auto"
              src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-5.png?v=1731657969&width=270"
              alt=""
            />
            <div className="absolute bg-white transition-all duration-600 group-hover:bg-[#a14651] group-hover:text-white w-[80%] h-18 items-center justify-center flex top-4/5 -translate-y-1/2">
              <h1 className="font-semibold text-xl">Athletic Footwear</h1>
            </div>
          </div>
        </a>
        {/* card2 */}
        <a
          href=""
          className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.25rem)]"
        >
          <div className="flex flex-col group text-center justify-center items-center relative">
            <img
              className="w-full h-auto"
              src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-6.png?v=1731657969&width=270"
              alt=""
            />
            <div className="absolute bg-white transition-all duration-500 group-hover:bg-[#a14651] group-hover:text-white w-[80%] h-18 items-center justify-center flex top-4/5 -translate-y-1/2">
              <h1 className="font-semibold text-xl">Luxury Leather Shoes</h1>
            </div>
          </div>
        </a>
        {/* card3 */}
        <a
          href=""
          className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.25rem)]"
        >
          <div className="flex flex-col group text-center justify-center items-center relative">
            <img
              className="w-full h-auto"
              src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-1.png?v=1731657969&width=270"
              alt=""
            />
            <div className="absolute bg-white transition-all duration-500 group-hover:bg-[#a14651] group-hover:text-white w-[80%] h-18 items-center justify-center flex top-4/5 -translate-y-1/2">
              <h1 className="font-semibold text-xl">Sustainable Footwear</h1>
            </div>
          </div>
        </a>
        {/* card4 */}
        <a
          href=""
          className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.25rem)]"
        >
          <div className="flex flex-col group text-center justify-center items-center relative">
            <img
              className="w-full h-auto"
              src="https://qx-shooz.myshopify.com/cdn/shop/collections/col-2.png?v=1731657969&width=270"
              alt=""
            />
            <div className="absolute bg-white transition-all duration-500 group-hover:bg-[#a14651] group-hover:text-white w-[80%] h-18 items-center justify-center flex top-4/5 -translate-y-1/2">
              <h1 className="font-semibold text-xl">Sandals & Slides</h1>
            </div>
          </div>
        </a>
      </div>

      {/* page 8 */}
      <div className="flex bg-[#333333] justify-center align-items-center flex-col mb-10 ">
        {/* sec 1 */}
        <div className="flex justify-center align-items-center  text-white mt-20 mb-5 ">
          <h1>FASHION SNEAKERS</h1>
        </div>
        <div className="flex justify-center align-items-center  text-white text-5xl mb-5 ">
          <h1>Timeless styles for everyday wear</h1>
        </div>
        <div className="flex justify-center align-items-center  text-white">
          <h1>High-performance footwear for sports and</h1>
        </div>
        <div className="flex justify-center align-items-center  text-white  ">
          <h1>Workouts</h1>
        </div>
        {/* sec 2 */}
        <div className="flex">
          {/* card1 */}
          <div className="relative mt-10 justify-center  flex w-120 h-70 ml-10 mb-15 gap-10">
            <div className="absolute text-white left-15 mt-15">
              <h1 className="font-semibold">COMFORT MEETS FASHION</h1>
              <p className="font-bold text-3xl mt-4 mb-4">
                Discover shoes <br /> that look great
              </p>
              <button className="underline text-white">SHOP NOW</button>
            </div>
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-1.png?v=1731045532&width=1920"
              alt=""
              className="rounded-md"
            />
          </div>
          {/* card2 */}
          <div className="relative mt-10 justify-center  flex w-120 h-70 ml-10 mb-15 gap-10">
            <div className="absolute text-white left-15 mt-15">
              <h1 className="font-semibold">ELEVATE YOUR LOOK</h1>
              <p className="font-bold text-3xl mt-4 mb-4">
                Find the perfect pair of <br /> shoes
              </p>
              <button className="underline text-white">SHOP NOW</button>
            </div>
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-2.png?v=1731045532&width=1920"
              alt=""
              className="rounded-md"
            />
          </div>
          {/* card3 */}
          <div className="relative mt-10 justify-center  flex w-120 h-70 ml-10 mb-15 gap-10 mr-10">
            <div className="absolute text-white left-15 mt-15">
              <h1 className="font-semibold">STEP INTO STYLE</h1>
              <p className="font-bold text-3xl mt-4 mb-4">
                The latest trends in <br /> footwear
              </p>
              <button className="underline text-white">SHOP NOW</button>
            </div>
            <img
              src="https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-3.png?v=1731045526&width=1920"
              alt=""
              className="rounded-md"
            />
          </div>
        </div>
        {/* sec3 */}
        <div className="flex justify-center gap-10 ml-15 mr-15 mb-20">
          <div className="relative w-full md:w-[calc(50%-0.625rem)] h-64 md:h-90">
            <div className="absolute flex flex-col top-1/2 -translate-y-1/2 left-6 md:left-10 text-white gap-1 md:gap-2 ">
              <h1 className="text-xs md:text-sm tracking-wider">
                SHOP BY BRAND
              </h1>
              <h2 className="text-xl md:text-3xl font-semibold">
                Find your favorite <br /> brands and styles
              </h2>
              <a className="mt-2 md:mt-5 underline " href="">
                SHOP NOW
              </a>
            </div>
            <a href="">
              <img
                className="w-full h-full rounded-md object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-4.png?v=1731045526&width=1920"
                alt=""
              />
            </a>
          </div>
          {/* 05 */}
          <div className="relative w-full md:w-[calc(50%-0.625rem)] h-64 md:h-90">
            <div className="absolute flex flex-col top-1/2 -translate-y-1/2 left-6 md:left-10 text-white gap-1 md:gap-2 ">
              <h1 className="text-xs md:text-sm tracking-wider">
                SALE AND CLEARANCE
              </h1>
              <h2 className="text-xl md:text-3xl font-semibold">
                Shop our latest deals
                <br />
                and discounts
              </h2>
              <a className="mt-2 md:mt-5 underline " href="">
                SHOP NOW
              </a>
            </div>
            <a href="">
              <img
                className="w-full h-full rounded-md object-cover"
                src="https://qx-shooz.myshopify.com/cdn/shop/files/five-col-banner-5.png?v=1731045526&width=1920"
                alt=""
              />
            </a>
          </div>
        </div>
      </div>

      {/* page 9 */}
      <div className=" mt-15 mb-15">
        {/* sec1 */}
        <div className="flex justify-center mt-15 mb-3 text-gray-500">
          <h1 className="font-semibold">SEASON'S END SALE</h1>
        </div>
        <div className="flex justify-center mb-5 text-5xl font-bold">
          <p>Huge discounts on last season's styles</p>
        </div>
        <div className="flex justify-center text-gray-500 font-semibold">
          Himenaeos nascetur tristique consequat mus ad.
        </div>
        <div className="flex justify-center  text-gray-500 font-semibold">
          Accumsan fringilla in laoreet id bibendum et.
        </div>
      </div>

      {/* page 10 */}
      <div className="flex mt-15 mb-15 gap-15  ml-18 mr-14">
        {/* 1 */}
        <div className="flex flex-col">
          {/* 1.1 */}
          <div className="flex w-100">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6 ">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic White Tennis Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.2 */}
          <div className="flex ">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Waterproof Hiking Boots
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.3 */}
          <div className="flex">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-4">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic Leather Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
        </div>
        {/* 2 */}
        <div className="flex flex-col">
          {/* 1.1 */}
          <div className="flex w-100">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6 ">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic White Tennis Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.2 */}
          <div className="flex ">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Waterproof Hiking Boots
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.3 */}
          <div className="flex">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-4">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic Leather Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
        </div>
        {/* 3 */}
        <div className="flex flex-col">
          {/* 1.1 */}
          <div className="flex w-100">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-4_a9f5532a-47cd-4f32-8958-57ee765f0a27.jpg?v=1731311278&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6 ">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic White Tennis Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.2 */}
          <div className="flex ">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-17.jpg?v=1731315215&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-6">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Waterproof Hiking Boots
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
          <hr className="w-full  text-zinc-300 mt-6 mb-6" />
          {/* 1.3 */}
          <div className="flex">
            <div className="">
              <img
                src="https://qx-shooz.myshopify.com/cdn/shop/files/product-3_be4a38ab-621f-46d5-a126-3488687e10f6.jpg?v=1731311211&width=180"
                alt=""
                className="w-16"
              />
            </div>
            <div>
              <div className="ml-4">
                <a className="font-semibold  hover:text-[#a14651] text-lg w-full">
                  Classic Leather Sneakers
                </a>
                <h1>$25.00</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* page 11 */}
      <div className="w-full mt-20 p-5 flex flex-col md:flex-row items-center gap-10 md:gap-0">
        <div className="w-full md:w-[50%] md:pl-25 flex flex-col gap-3 items-start ">
          <h1 className="text-sm tracking-[0.2em]">OUR MOST POPULAR STYLES</h1>
          <h2 className="text-3xl md:text-5xl font-semibold mt-2 leading-tight">
            Save big on shoes
            <br className="hidden md:block" />
            from last season
          </h2>
          <p className="mt-5 text-sm md:text-base">
            Morbi natoque id finibus natoque sapien turpis elementum maximus.
            <br className="hidden md:block" /> Sociosqu auctor a urna consequat
            laoreet nisi accumsan magna.
            <br className="hidden md:block" /> Adipiscing vulputate nec euismod,
            a aliquam enim. Mi facilisi ex est
            <br className="hidden md:block" /> habitant lacus sagittis vitae.
          </p>
          <p className="mt-3 text-sm md:text-base">
            Molestie dolor mus vitae penatibus sed lectus convallis ut neque.
            Leo
            <br className="hidden md:block" /> elementum euismod penatibus cras
            sociosqu aliquet tellus.
          </p>
          <button className="bg-[#a14651] text-white px-6 py-2 hover:bg-black flex items-center mt-7">
            SHOP NOW <FiArrowRight className="ml-2" />
          </button>
        </div>
        <div className="w-full md:w-[50%]">
          <img
            className="w-full h-auto object-cover"
            src="https://qx-shooz.myshopify.com/cdn/shop/files/video-pic.png?v=1731407733&width=540"
            alt=""
          />
        </div>
      </div>
      {/* page12 */}
      <div className="w-full py-10 md:h-27 bg-linear-to-r from-[#514989] via-[#73476f] to-[#a3464e] text-white mt-10 justify-center gap-8 md:gap-100 items-center flex flex-col md:flex-row px-4 text-center">
        <h1 className="text-lg md:text-xl">
          Discover Our Stores: Your Local Shoe Haven
        </h1>
        <button className="w-40 h-10 bg-[#4d498c]   transition-colors font-semibold">
          FIND STORE
        </button>
      </div>
      {/* page 13 */}
      <div className="">
        <div className="justify-center text-center mt-20 mb-10">
          <h1 className="font-bold text-4xl mb-4">
            Customer Feedback Highlights
          </h1>
          <p className="mb-15 text-zinc-500">
            Laoreet ridiculus congue magna malesuada
            <br />
            phasellus condimentum taciti mus primis.
          </p>
        </div>
        <div className="flex ml-15 mr-15 gap-10 opacity-45 ">
          <div className="flex flex-col hover:opacity-100">
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-1.png?v=1731499378&width=1920"
              alt=""
            />
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-6.png?v=1731499378&width=1920"
              alt=""
            />
          </div>
          <div className="flex flex-col">
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-2.png?v=1731499378&width=1920"
              alt=""
            />
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-7.png?v=1731499378&width=1920"
              alt=""
            />
          </div>
          <div className="flex flex-col">
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-3.png?v=1731499378&width=1920"
              alt=""
            />
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-8.png?v=1731499378&width=1920"
              alt=""
            />
          </div>
          <div className="flex flex-col">
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-4.png?v=1731499378&width=1920"
              alt=""
            />
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-9.png?v=1731499378&width=1920"
              alt=""
            />
          </div>
          <div className="flex flex-col">
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-5.png?v=1731499378&width=1920"
              alt=""
            />
            <img
              className="hover:cursor-pointer hover:scale-105 transition-transform duration-300 hover:opacity-100"
              src="https://qx-shooz.myshopify.com/cdn/shop/files/text-logo-10.png?v=1731499378&width=1920"
              alt=""
            />
          </div>
        </div>
      </div>
      {/* page 14 */}
      <div className='mt-15 md:ml-30 lg:ml-20 flex flex-col  gap-3 px-4'>
            <h1 className='text-zinc-500 text-sm tracking-widest'>FROM THE BLOG</h1>
            <h2 className='text-3xl md:text-[3.5em] font-semibold mt-2 leading-tight'>Recently Our Posts</h2>
            <p className='text-zinc-500 text-sm md:text-base'>Sit amet conse ctetur adipisicing elit, sed do<br className="hidden md:block"/> eiusmod tempor incididunt ut labore et dolore<br className="hidden md:block"/> magna aliqua.</p>
            <div className='flex flex-col lg:flex-row gap-10 mt-10 '>
                <div className='flex relative w-full lg:w-135 h-64 md:h-90'>
                    <a className='w-full h-full' href=""><img className='w-full h-full object-cover' src="https://qx-shooz.myshopify.com/cdn/shop/articles/blog-2.png?v=1731500928&width=1080" alt="" /></a>
                    <div className='absolute inset-0 bg-linear-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6 md:p-15 text-white'>
                        <h1 className='flex gap-8 text-sm'>Oct 28 2024<span className='flex items-center gap-1'><BiCommentDetail/>0 comments</span></h1>
                        <a className='text-xl md:text-2xl mt-2' href="">The Future of Footwear: A Look Ahead</a>
                    </div>
                </div>
                <div className='gap-6 flex flex-col'>
                    {[1, 6, 5].map((num, idx) => (
                        <div key={num} className='flex items-start md:items-center'>
                            <a href=""><img className='w-24 md:w-40 h-16 md:h-26 object-cover shrink-0' src={https://qx-shooz.myshopify.com/cdn/shop/articles/blog-${num}.png?v=17315009${num === 1 ? '21' : num === 6 ? '62' : '94'} &width=1080} alt="" /></a>
                            <div className='ml-4 md:ml-5'>
                                <h1 className='flex gap-3 md:gap-5 text-xs md:text-sm text-zinc-500'>Oct 28 2024 <span className='flex items-center gap-1'><BiCommentDetail/>0 comments</span></h1>
                                <a className='text-lg md:text-2xl mt-1 md:mt-2 flex font-semibold hover:text-[#a14651] leading-tight' href="">
                                    {num === 1 ? "Eco-Friendly Footwear: Sustainable Style" : num === 6 ? "The Ultimate Guide to Sneaker Care" : "How to Style Your Favorite Sneakers"}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>    
            </div>
        </div>
    </div>
  );
}

export default Home;
