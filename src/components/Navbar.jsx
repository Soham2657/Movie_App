import logo from "../assets/logo1.png";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-b from-red-900 via-red-950 to-black p-4 text-white">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="logo"
            className="h-10 w-10 md:h-12 md:w-12 rounded-md border border-white object-cover"
          />
          <span className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-200 to-red-400">
            Movie Hype
          </span>
        </div>

        {/* Menu */}
        <ul className="flex flex-col md:flex-row gap-4 md:gap-8 text-lg">
          <li className="hover:text-red-400 cursor-pointer">Home</li>
          <li className="hover:text-red-400 cursor-pointer">Movies</li>
          <li className="hover:text-red-400 cursor-pointer">Series</li>
          <li className="hover:text-red-400 cursor-pointer">Trending</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
