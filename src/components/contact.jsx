import { NavLink } from "react-router-dom";
import logo from "../components/image.png"; 
import Footer from "../components/footer";
function Contact (){
  return <>
   <div>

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
    
  </div>

  <div className="bg-white flex justify-center px-4 py-2">
        <ul className="flex gap-8 items-center text-lg font-medium text-gray-700 mr-5">
         <NavLink to="/"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Home</li></NavLink>
         <NavLink to="/Shop"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Shop</li></NavLink>
         <NavLink to="/Contact"> <li className="hover:text-red-500 cursor-pointer underline underline-offset-4 decoration-red-700">Contact</li></NavLink>

       
       </ul>

    </div>
    <Footer/>
          </>
};
export default Contact