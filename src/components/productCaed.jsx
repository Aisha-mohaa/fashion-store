import img from "../assets/girl.png"
import shoping from "../assets/images/image.png"

function Test (){
  return<div>
    <div className="text-black animate-slidetop">
      <div className="text-center">
      <h1 className="text-yellow-600 text-2xl font-thin">what our Customers  say</h1>
      <h1 className="text-2xl font-bold">Testimonial</h1>
      <p className="font-thin">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam, debitis?</p>
     </div>


     <div className="flex gap-6 mt-10">

     <div className="bg-gray-300 w-96 h-72 rounded-3xl ml-5">
       
       
    <div className="ml-10 mt-3">

     <div>
      <img className="w-24 h-24 rounded-full " src={img} alt="" />
     </div>
     <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Ex delectus hic modi accusamus, facilis inventore quos exercitationem itaque doloremque nesciunt?</p>
     <h1 className="text-2xl font-bold">fatma</h1>
    </div>
     </div>
     <div className="bg-gray-300 w-96 h-72 rounded-3xl ml-5">
       
       
    <div className="ml-10 mt-3">

     <div>
      <img className="w-24 h-24 rounded-full " src={shoping} alt="" />
     </div>
     <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Ex delectus hic modi accusamus, facilis inventore quos exercitationem itaque doloremque nesciunt?</p>
     <h1 className="text-2xl font-bold">Aisha</h1>
    </div>
     </div>
     <div className="bg-gray-300 w-96 h-72 rounded-3xl ml-5">
       
       
    <div className="ml-10 mt-3">

     <div>
      <img className="w-24 h-24 rounded-full " src={shoping} alt="" />
     </div>
     <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Ex delectus hic modi accusamus, facilis inventore quos exercitationem itaque doloremque nesciunt?</p>
     <h1 className="text-2xl font-bold">maryama</h1>
    </div>
     </div>
     <div className="bg-gray-300 w-96 h-72 rounded-3xl ml-5">
       
       
    <div className="ml-10 mt-3">

     <div>
      <img className="w-24 h-24 rounded-full " src={shoping} alt="" />
     </div>
     <p className="font-thin">Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Ex delectus hic modi accusamus, facilis inventore quos exercitationem itaque doloremque nesciunt?</p>
     <h1 className="text-2xl font-bold">basra</h1>
    </div>
     </div>
       </div>

     </div>

  </div>


}

export default Test