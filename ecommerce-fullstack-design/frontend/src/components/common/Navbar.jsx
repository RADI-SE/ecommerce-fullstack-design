import { Link } from "react-router-dom";
import { Menu, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-border-gray h-14 sticky top-0 z-50">
      <div className="mx-auto px-4 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full max-w-screen-2xl mx-auto">
          {/* Left Navigation */}
          <div className="flex items-center gap-4 lg:gap-8">
            <button className="p-0 hover:opacity-70 transition-opacity" aria-label="Menu">
              <Menu className="w-6 h-6 text-dark" />
            </button>
            
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <Link to="/" className="text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                All category
              </Link>
              <Link to="/hot-offers" className="text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                Hot offers
              </Link>
              <Link to="/gift-boxes" className="text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                Gift boxes
              </Link>
              <Link to="/projects" className="text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                Projects
              </Link>
              <Link to="/menu" className="text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                Menu item
              </Link>
              <button className="flex items-center gap-1 text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
                Help
                <ChevronDown className="w-6 h-6 text-icon-gray" />
              </button>
            </div>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-4 lg:gap-6">
            <button className="flex items-center gap-2 text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
              <span className="hidden sm:inline">English, USD</span>
              <span className="sm:hidden">EN</span>
              <ChevronDown className="w-6 h-6 text-icon-gray" />
            </button>
            
            <button className="flex items-center gap-2 text-dark font-medium text-base hover:opacity-70 transition-opacity whitespace-nowrap">
              <span className="hidden sm:inline">Ship to</span>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/c669f592c812216a21dbf70377006355f5eb7fd6?width=44" 
                alt="Germany flag" 
                className="w-[22px] h-4"
              />
              <ChevronDown className="w-6 h-6 text-icon-gray" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
