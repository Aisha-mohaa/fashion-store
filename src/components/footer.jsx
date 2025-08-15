import logo from "./image.png";

function Footer() {
  return (
    <footer className="bg-yellow-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & Description */}
        <div>
          <img
            src={logo}
            alt="Fashion Store Logo"
            className="h-20 w-20 rounded-full object-contain mb-4"
          />
          <p className="text-gray-300 text-sm leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br /> Ipsam saepe voluptates perspiciatis placeat.
          </p>
        </div>

        {/* Important Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3 border-b border-yellow-600 inline-block pb-1">
            Important Links
          </h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer">Home</li>
            <li className="hover:text-yellow-400 cursor-pointer">Kids Dress</li>
            <li className="hover:text-yellow-400 cursor-pointer">Men's Dress</li>
            <li className="hover:text-yellow-400 cursor-pointer">Women's Dress</li>
          </ul>
        </div>

        {/* More Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3 border-b border-yellow-600 inline-block pb-1">
            Links
          </h2>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-yellow-400 cursor-pointer">About Us</li>
            <li className="hover:text-yellow-400 cursor-pointer">Services</li>
            <li className="hover:text-yellow-400 cursor-pointer">shop</li>
            <li className="hover:text-yellow-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold mb-3 border-b border-yellow-600 inline-block pb-1">
            Follow Us
          </h2>
          <div className="flex gap-4 text-2xl">
            <a
              href="#"
              className="bg-yellow-700 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="#"
              className="bg-yellow-700 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a
              href="#"
              className="bg-yellow-700 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <i className="fa-brands fa-facebook-f"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-yellow-700 mt-10 pt-4 text-center text-sm text-gray-400">
        ©Fashion Store. All rights.
      </div>
    </footer>
  );
}

export default Footer;
