import React, { useContext, useEffect, useRef, useState } from "react";
import Logo from "../../public/Logo.jpg";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useCart } from "../context/CartContext";
import { Menu, X, ShoppingCart, Search, User, ChevronDown, LogOut, LayoutDashboard, Calendar, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const dropdownRef = useRef(null);

  const { token, setToken, userData } = useContext(AppContext);
  const { cartItemCount, clearCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    setToken(false);
    localStorage.removeItem("token");
    clearCart();
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setShowMenu(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/ourservices" },
    { name: "Hospitals", path: "/hospital" },
    { name: "Consult", path: "/consultdoctor" },
    { name: "Medicines", path: "/medicines" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-nav py-3 h-20" : "bg-transparent py-5 h-24"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <img src={Logo} alt="MedLinkPlus" className="h-10 w-auto rounded-lg shadow-sm" />
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-gray-800' : 'text-gray-900'}`}>
              MedLink<span className="text-[#1c7856]">Plus</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-[#1c7856] font-medium text-base transition-colors relative group"
              >
                {link.name}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1c7856] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">

            {/* Search (Desktop) */}
            <div className="hidden md:flex items-center bg-white/50 backdrop-blur-sm border border-gray-200 rounded-full px-3 py-1.5 focus-within:ring-2 ring-[#1c7856]/50 transition-all">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm ml-2 w-24 focus:w-40 transition-all text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 hover:bg-gray-100/50 rounded-full transition-colors group">
              <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-[#1c7856] transition-colors" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 h-5 w-5 flex items-center justify-center bg-[#1c7856] text-white text-xs font-bold rounded-full shadow-md animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              {token && userData ? (
                <div
                  className="flex items-center gap-2 cursor-pointer p-1 pr-2 rounded-full hover:bg-white/50 transition-all border border-transparent hover:border-gray-200"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                  <img src={userData.image} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-gray-200" />
                  <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                </div>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="bg-[#1c7856] text-white px-5 py-2 rounded-full font-medium hover:bg-[#155d43] hover:shadow-lg hover:-translate-y-0.5 transition-all text-sm"
                >
                  Login
                </button>
              )}

              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 glass-panel rounded-xl shadow-xl py-2 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-800">Hello, Patient</p>
                      <p className="text-xs text-gray-500 truncate">user@example.com</p>
                    </div>
                    <div className="py-1">
                      <Link to="/myprofile" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50/50 hover:text-[#1c7856] transition-colors">
                        <User className="w-4 h-4" /> My Profile
                      </Link>
                      <Link to="/userappoint" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50/50 hover:text-[#1c7856] transition-colors">
                        <Calendar className="w-4 h-4" /> My Appointments
                      </Link>
                      <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50/50 hover:text-[#1c7856] transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Link>
                    </div>
                    <div className="border-t border-gray-100 pt-1">
                      <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50/50 transition-colors text-left">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-gray-700"
              onClick={() => setShowMenu(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {showMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenu(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-64 bg-white/90 glass-panel shadow-2xl z-[51] lg:hidden p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold text-[#1c7856]">Menu</span>
                <button onClick={() => setShowMenu(false)} className="p-1 rounded-full hover:bg-gray-100">
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="text-lg font-medium text-gray-700 hover:text-[#1c7856] hover:translate-x-1 transition-all"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-gray-200">
                {!token && (
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full bg-[#1c7856] text-white py-3 rounded-lg font-semibold shadow-lg hover:bg-[#155d43] transition-all"
                  >
                    Login / Sign Up
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
