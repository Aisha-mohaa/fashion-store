import logo from "./image.png"; 
import img from "../assets/images/shopin.png";
import Home from "../pages/home";
import { NavLink } from "react-router-dom";

function App() {
  return (
    <div className="bg-yellow min-h-screen text-white">
   <div className="bg-yellow-700 flex items-center justify-between px-3 py-3">
  <img
    src={logo}
    alt="Fashion Store Logo"
    className="h-16 w-16 rounded-full object-contain animate-pulse"
  /> <div className=" ml-[40%] flex gap-5 text-black ">

    <button className="bg-white px-6 py-2 rounded-lg ">logIn</button>
    <button className="bg-white px-6 py-2 rounded-lg ">singUp</button>
     <li className="relative flex items-center hover:text-red-500 cursor-pointer">
           <i className="fas fa-shopping-cart text-2xl"></i>
           <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
             0
           </span>
         </li>
  </div>
  <div className="flex items-center bg-white rounded-lg  w-64 shadow mr-20">
    
    <input
      type="text"
      placeholder="Search"
      className="px-3 py-2 outline-none rounded-lg text-black w-full"
    />
  </div>


</div>

    <div className="bg-white flex justify-center px-4 py-2">
        <ul className="flex gap-8 items-center text-lg font-medium text-gray-700 mr-5">
         <NavLink to="/"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Home</li></NavLink>
         <NavLink to="/Shop"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Shop</li></NavLink>
         <NavLink to="/Contact"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Contact</li></NavLink>

       
       </ul>

    </div>


      <div className="bg-gray-200 flex items-center justify-between px-16 py-16 text-black ">
        <div className="max-w-lg animate-slideInBottom">
          <h2 className="text-4xl font-bold leading-tight">
            these days <span className="text-yellow-700">50%</span> off on all <br /> Men's Wear
          </h2>
          <p className="text-black mt-4 text-sm">
            Lorem His Life will forever be Changed dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
          <button className="bg-yellow-600 text-black px-6 py-3 rounded-md mt-6 font-semibold">
            Order Now
          </button>
        </div>

        <div className="relative animate-slideRight">
          <div className="absolute -top-5 -left-20 w-96 h-[90%] bg-yellow-600 rotate-45 rounded-lg mt-12  "></div>
          
          <img src={img} alt="Shopping Couple"className="relative z-10 w-64 mr-20 mb-20 rounded-full"/>
        </div>
      </div>

      <Home/>
    </div>

  );
}

export default App;

