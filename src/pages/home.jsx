import img from "../assets/girl.png"
import imag from "../assets/images/daress.png"
import image from "../assets/images/girll.png"
import imagee from "../assets/images/gi.png"
import imm from "../assets/images/imm.png"

import shirt from "../assets/images/shirt.png"
import shirtt from "../assets/images/shiir.png"
import shir from "../assets/images/shhir.png"
import shi from "../assets/images/shirtt.png"

import shoping from "../assets/images/image.png"
import Test from "../components/productCaed"

import copy1 from "../assets/images/image copy.png"
import copy2 from "../assets/images/image copy 2.png"
import copy3 from "../assets/images/image copy 3.png"
import copy4 from "../assets/images/image copy 4.png"
import copy5 from "../assets/images/image copy 5.png"
import Footer from "../components/footer"

function Home (){
    return <>
    <div className="bg-white text-black animate-slideInBottom">
      <div className="text-center">
        <p className="text-2xl font-thin text-yellow-500">Top selling product fore you</p>
        <h1 className="text-3xl font-semibold font-serif">women's dresses <span className="text-2xl rounded-full">👗</span></h1>
        <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, <br /> tempore ea omnis et sed asperiores reprehenderit reiciendis nobis ut quia</p>
      </div>
      <div className="flex  gap-12 mt-5 ml-16 ">

      <div className="text-black text-xl  rounded-lg w-56 h-64 bg-white border border-t-8 ">
        <div>
            <img className="w-44 h-44 mt-3 ml-3 animate-slideleft" src={img} alt="" />
        </div>
        <h1>women westeren</h1>
        <p className="font-thin">rated</p>
      </div>
      <div className="text-black text-xl  rounded-lg w-56 h-64 bg-white border border-t-8">
        <div>
            <img className="w-44 h-44 mt-3 ml-3 animate-slidetop" src={imag} alt="" />
        </div>
        <h1>women westeren</h1>
        <p className="font-thin">rated</p>
      </div>
      <div className="text-black text-xl  rounded-lg w-56 h-64 bg-white border border-t-8">
        <div>
            <img className="w-44 h-44 mt-3 ml-3 animate-slidetop" src={image} alt="" />
        </div>
        <h1>women westeren</h1>
        <p className="font-thin">rated</p>
      </div>
      <div className="text-black text-xl  rounded-lg w-56 h-64 bg-white border border-t-8">
        <div>
            <img className="w-44 h-44 mt-3 ml-3 animate-slidetop" src={imagee} alt="" />
        </div>
        <h1>women westeren</h1>
        <p className="font-thin">rated</p>
      </div>
      <div className="text-black text-xl  rounded-lg w-56 h-64 bg-white border border-t-8 mr-10">
        <div>
            <img className="w-44 h-44 mt-3 ml-3 animate-slidetop" src={imm} alt="" />
        </div>
        <h1>women westeren</h1>
        <p className="font-thin">rated</p>
      </div>

      </div>
      <div className="text-center">

      <button className="bg-yellow-500 px-12 py-2 text-2xl rounded-lg mt-5 ">View All </button>
      </div>
    </div>

     <div className="bg-white mt-10 text-black animate-slideInBottom">
       <div className="ml-20">
        <p className="text-2xl font-thin text-yellow-500">Top Rated product</p>
        <h1 className="text-3xl font-bold font-serif">men's dress <span className="text-2xl rounded-full"></span></h1>
        <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, </p>
      </div>
      <div className="flex gap-12 bg-white mt-5 ml-16 ">

      <div className="text-black rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideRight" src={shirt} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">men's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-2 ml-10 py-2 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideRight" src={shirtt} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">men's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideRight" src={shir} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">men's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideRight" src={shi} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">men's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>


      </div>

    </div> 
     <div className="bg-white mt-10 text-black animate-slidetop">
       <div className="ml-20">
        <p className="text-2xl font-thin text-yellow-500">Top  product</p>
        <h1 className="text-3xl font-bold font-serif">kid's dress <span className="text-2xl rounded-full"></span></h1>
        <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi, </p>
      </div>
      <div className="flex gap-12 bg-white mt-5 ml-16 ">

      <div className="text-black rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideUpDown" src={copy1} alt="" />
        </div>
        <div className="hover:bg-yellow-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">kid's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-2 ml-10 py-2 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideUpDown" src={copy2} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">kid's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideUpDown" src={copy3} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">kid's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideUpDown" src={copy4} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">kid's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>
      <div className="text-black  rounded-lg w-72 h-96 bg-white text-xl border border-gray-300 ">
        <div>
            <img className="w-36 h-36 mt-3 ml-10 animate-slideUpDown" src={copy5} alt="" />
        </div>
        <div className="hover:bg-gray-700 hover:text-white">

        <p className="font-thin text-center">⭐⭐⭐⭐⭐</p>
        <h1 className="font-semibold text-center text-2xl">kid's dress</h1>
        <p className="font-thin text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button className="bg-yellow-500 px-3 py-1 ml-10 rounded-full mt-5 ">Order Now </button>
        </div>
      </div>


      </div>

    </div> 



    <div className="items-center ml-20 mb-10 mt-10">

    <div className="flex gap-20 mt-5 ">
    <div>
        <img className="h-72 w-72" src={shoping} alt="" />
    </div>
    <div className="space-y-7 ">
        <div className="text-black">
            <h1 className="text-2xl font-bold">Winter sale up of 20 % Off</h1>
            <p className="font-thin text-xl">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Nobis, eveniet excepturi. Error neque sunt laborum.</p>
        </div>
        <div className="flex gap-5 text-black">
        <div>
        <i className="bg-gray-400 py-2 px-3 rounded-full fa-solid fa-box"></i>
        </div>
        <div>
            <h1 className="text-2xl">Quality Product</h1>
        </div>
        </div>
        <div className="flex gap-5 text-black">
        <div>
        <i className="bg-yellow-500 py-2 px-3 rounded-full fa-solid fa-truck"></i>         
        </div>
        <div>
            <h1 className="text-2xl">Fast Delevery</h1>
        </div>
        </div>
        <div className="flex gap-5 text-black">
        <div>
        <i className="bg-green-300 py-2 px-3 rounded-full fa-solid fa-gift "></i>
        </div>
        <div>
            <h1 className="text-2xl ">Easy Payment Methid</h1>
        </div>
        </div>
        <div className="flex gap-5 text-black">
        <div>
       <i className="bg-sky-400 py-2 px-2 rounded-full fa-solid fa-credit-card  text-2xl"></i>             
        </div>
        <div>
            <h1 className="text-2xl ">Get Offers</h1>
        </div>
        </div>

    </div>

    </div>
    </div>







  



   <Test/>

   <Footer/>


    </>
}

export default Home




