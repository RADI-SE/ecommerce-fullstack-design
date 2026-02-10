import { Link } from "react-router-dom";
import { ShoppingCart, Heart, MessageSquare, User, ChevronDown } from "lucide-react";
import { useState } from "react";

function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All category");

  const handleSearch = () => {
    console.log("Searching:", searchQuery, "in", selectedCategory);
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between min-h-[86px] py-4 gap-2 sm:gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11">
              {/* Shopping bag icon */}
              <svg
                width="44"
                height="44"
                viewBox="0 0 44 44"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.8">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M14.4676 1.91406H37.185C40.9489 1.91406 44.0002 5.28653 44.0002 9.44667V34.5554C44.0002 38.7155 40.9489 42.088 37.185 42.088H14.4676C10.7036 42.088 7.65234 38.7155 7.65234 34.5554L7.65234 9.44667C7.65234 5.28653 10.7036 1.91406 14.4676 1.91406Z"
                    fill="#0D6EFD"
                    fillOpacity="0.2"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.13094 1.91406H32.044C36.006 1.91406 39.2179 5.28653 39.2179 9.44667V34.5554C39.2179 38.7155 36.006 42.088 32.044 42.088H8.13094C4.1689 42.088 0.957031 38.7155 0.957031 34.5554L0.957031 9.44667C0.957031 5.28653 4.1689 1.91406 8.13094 1.91406Z"
                    fill="#0D6EFD"
                  />
                  <g opacity="0.7">
                    <path
                      opacity="0.3"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M15.2883 18.3555H14.3078C14.2572 18.3555 14.1823 18.4258 14.1794 18.4722L13.457 30.1469L26.9529 30.1444L26.2234 18.4722C26.2206 18.4275 26.1438 18.3555 26.095 18.3555H25.1145V20.3207C25.1145 20.8634 24.6746 21.3033 24.1319 21.3033C23.5892 21.3033 23.1493 20.8634 23.1493 20.3207V18.3555H17.2535V20.3207C17.2535 20.8634 16.8136 21.3033 16.2709 21.3033C15.7282 21.3033 15.2883 20.8634 15.2883 20.3207V18.3555Z"
                      fill="white"
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M20.2016 11.4766C22.9136 11.4766 25.1147 13.6779 25.1147 16.3874L26.0952 16.3897C27.1817 16.3897 28.1175 17.2686 28.185 18.3491L28.9227 30.1522C28.9903 31.2344 28.1681 32.1116 27.0848 32.1116H13.3184C12.2357 32.1116 11.4129 31.2327 11.4804 30.1522L12.2181 18.3491C12.2858 17.2669 13.2196 16.3897 14.3079 16.3897H15.2885C15.2885 13.6764 17.4913 11.4766 20.2016 11.4766ZM23.1494 16.3898C23.1494 14.7633 21.8282 13.4419 20.2016 13.4419C18.5761 13.4419 17.2537 14.7625 17.2537 16.3875L23.1494 16.3898ZM15.2885 18.3549H14.3079C14.2574 18.3549 14.1825 18.4252 14.1796 18.4716L13.4572 30.1463L26.9531 30.1438L26.2236 18.4716C26.2208 18.4269 26.144 18.3549 26.0952 18.3549H25.1147V20.3201C25.1147 20.8628 24.6748 21.3027 24.1321 21.3027C23.5894 21.3027 23.1494 20.8628 23.1494 20.3201V18.3549H17.2537L17.2537 20.3201C17.2537 20.8628 16.8138 21.3027 16.2711 21.3027C15.7284 21.3027 15.2885 20.8628 15.2885 20.3201V18.3549Z"
                      fill="white"
                    />
                  </g>
                </g>
              </svg>
            </div>
            <span className="text-[#8CB7F5] font-inter text-lg sm:text-[22px] font-normal hidden sm:block">
              Brand
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-[665px] mx-2 sm:mx-4">
            <div className="flex items-center h-8 sm:h-10">
              {/* Search Input */}
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 sm:h-10 px-2 sm:px-3 text-sm sm:text-base border border-primary rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Category Dropdown - Hidden on mobile */}
              <div className="relative hidden md:block">
                <button className="flex items-center justify-between h-8 sm:h-10 px-2 sm:px-3 min-w-[100px] sm:min-w-[145px] text-sm sm:text-base border-t border-b border-primary bg-white hover:bg-gray-50">
                  <span className="text-dark truncate">{selectedCategory}</span>
                  <ChevronDown className="w-4 h-4 sm:w-6 sm:h-6 ml-1 sm:ml-2 text-gray-500 flex-shrink-0" />
                </button>
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="h-8 sm:h-10 px-3 sm:px-5 text-sm sm:text-base font-medium text-white rounded-r-md bg-gradient-to-b from-[#127FFF] to-[#0067FF] hover:opacity-90 min-w-[70px] sm:min-w-[100px]"
              >
                Search
              </button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 flex-shrink-0">
            {/* Profile - Hidden on small mobile */}
            <Link to="/profile" className="hidden sm:flex flex-col items-center gap-1 group">
              <User className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-primary" />
              <span className="text-[10px] sm:text-xs text-gray-500 group-hover:text-primary">
                Profile
              </span>
            </Link>

            {/* Message - Hidden on mobile */}
            <Link to="/messages" className="hidden md:flex flex-col items-center gap-1 group">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-primary" />
              <span className="text-[10px] sm:text-xs text-gray-500 group-hover:text-primary">
                Message
              </span>
            </Link>

            {/* Orders - Hidden on mobile */}
            <Link to="/orders" className="hidden md:flex flex-col items-center gap-1 group">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-primary" />
              <span className="text-[10px] sm:text-xs text-gray-500 group-hover:text-primary">
                Orders
              </span>
            </Link>

            {/* Cart - Always visible */}
            <Link to="/cart" className="flex flex-col items-center gap-1 group">
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-primary" />
              <span className="text-[10px] sm:text-xs text-gray-500 group-hover:text-primary">
                Cart
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
export default Header;