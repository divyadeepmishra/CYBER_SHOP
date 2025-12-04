import { AnimatePresence, motion, useMotionTemplate, useMotionValue, Variants } from 'framer-motion';
import { Check, Cpu, Database, Globe, Lock, Minus, Plus, Radio, Server, Shield, ShoppingCart, Terminal, User, Wifi, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import AuthOverlay from './AuthOverlay';
import CheckoutOverlay from './CheckoutOverlay';

interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  // Hardware
  { id: 1, name: "WiFi Pineapple", price: "₹16,999", description: "Advanced wireless auditing tool for network analysis.", icon: <Wifi className="w-12 h-12" />, category: "Hardware" },
  { id: 2, name: "Rubber Ducky", price: "₹4,999", description: "Keystroke injection tool for rapid payload deployment.", icon: <Terminal className="w-12 h-12" />, category: "Hardware" },
  { id: 3, name: "Proxmark3", price: "₹29,999", description: "The industry standard for RFID/NFC analysis.", icon: <Cpu className="w-12 h-12" />, category: "Hardware" },
  { id: 4, name: "HackRF One", price: "₹27,500", description: "Software Defined Radio peripheral capable of transmission.", icon: <Radio className="w-12 h-12" />, category: "Hardware" },
  { id: 5, name: "Flipper Zero", price: "₹14,500", description: "Portable multi-tool for geeks.", icon: <Cpu className="w-12 h-12" />, category: "Hardware" },
  { id: 6, name: "LAN Turtle", price: "₹5,499", description: "Covert System Administration and Penetration Testing tool.", icon: <Server className="w-12 h-12" />, category: "Hardware" },

  // Software
  { id: 7, name: "Burp Suite Pro", price: "₹34,999", description: "The world's most widely used web application security testing software.", icon: <Globe className="w-12 h-12" />, category: "Software" },
  { id: 8, name: "Metasploit Pro", price: "₹1,25,000", description: "The world's most used penetration testing framework.", icon: <Database className="w-12 h-12" />, category: "Software" },
  { id: 9, name: "Cobalt Strike", price: "₹2,90,000", description: "Software for Adversary Simulations and Red Team Operations.", icon: <Terminal className="w-12 h-12" />, category: "Software" },
  { id: 10, name: "Nessus", price: "₹2,49,000", description: "The #1 vulnerability assessment solution.", icon: <Shield className="w-12 h-12" />, category: "Software" },

  // Training
  { id: 11, name: "Ethical Hacking 101", price: "₹2,499", description: "Comprehensive guide to network security fundamentals.", icon: <Shield className="w-12 h-12" />, category: "Training" },
  { id: 12, name: "Advanced Pen-Testing", price: "₹12,999", description: "Master the art of penetration testing.", icon: <Lock className="w-12 h-12" />, category: "Training" },
  { id: 13, name: "OSCP Bootcamp", price: "₹85,000", description: "Intensive preparation for the OSCP certification.", icon: <Terminal className="w-12 h-12" />, category: "Training" },
  { id: 14, name: "Social Engineering", price: "₹6,999", description: "Learn the psychological aspects of hacking.", icon: <User className="w-12 h-12" />, category: "Training" },
];

interface StoreInterfaceProps {
  isOpen: boolean;
  onClose: () => void;
}

const StoreInterface: React.FC<StoreInterfaceProps> = ({ isOpen, onClose }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState<number | null>(null);

  // Mouse tracking for Ether Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const backgroundGradient = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(0, 255, 65, 0.15), transparent 80%)`;

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    // Feedback animation
    setAddedFeedback(product.id);
    setTimeout(() => setAddedFeedback(null), 1000);
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const parsePrice = (priceStr: string) => {
    return parseFloat(priceStr.replace(/[^0-9.-]+/g, ""));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (parsePrice(item.price) * item.quantity), 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    },
    exit: { y: 20, opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#050505] text-[#00ff41] overflow-hidden font-mono cursor-default"
        >
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none"
               style={{
                 backgroundImage: 'linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)',
                 backgroundSize: '40px 40px'
               }}>
          </div>

          {/* Mouse-Following Ether Effect */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: backgroundGradient }}
          />

          {/* Header - Liquid Glass Navbar */}
          <div className="fixed top-0 left-0 right-0 z-40 flex pointer-events-none">
            <motion.header
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="pointer-events-auto flex justify-between items-center px-6 py-3 md:px-8 md:py-4 bg-black/40 backdrop-blur-xl border-b border-[#00ff41]/20 shadow-[0_8px_32px_0_rgba(0,255,65,0.1)] w-[75%] mx-auto rounded-b-3xl"
            >
              <div className="flex items-center gap-4">
                <button onClick={onClose} className="hover:text-white transition-colors">
                  <span className="text-xl md:text-2xl font-bold tracking-tighter">&lt;CYBER_STORE /&gt;</span>
                </button>
              </div>

              <div className="flex items-center gap-4 md:gap-8">
                <nav className="hidden md:flex gap-6 text-xs md:text-sm uppercase tracking-widest">
                  {["All", "Hardware", "Software", "Training"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`hover:text-white transition-colors relative ${selectedCategory === cat ? 'text-white' : 'text-[#00ff41]/60'}`}
                    >
                      {cat}
                      {selectedCategory === cat && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#00ff41] shadow-[0_0_10px_#00ff41]"
                        />
                      )}
                    </button>
                  ))}
                </nav>

                <div className="flex items-center gap-3 md:gap-4">
                  <button
                    onClick={() => setIsAuthOpen(true)}
                    className="flex items-center gap-2 text-xs md:text-sm uppercase tracking-wider hover:text-white transition-colors"
                  >
                    <User className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="hidden lg:inline">{isLoggedIn ? 'OPERATOR' : 'LOGIN'}</span>
                  </button>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsCartOpen(true)}
                    className="relative p-2 hover:bg-[#00ff41]/10 rounded-full transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                    {cart.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-[#00ff41] text-black text-[10px] md:text-xs font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full">
                        {cart.reduce((acc, item) => acc + item.quantity, 0)}
                      </span>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.header>
          </div>

          {/* Mobile Category Filter (Visible only on small screens) */}
          <div className="md:hidden fixed top-24 left-0 right-0 z-30 px-4">
             <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {["All", "Hardware", "Software", "Training"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#00ff41] text-black border-[#00ff41]'
                        : 'bg-black/50 text-[#00ff41] border-[#00ff41]/30 backdrop-blur-md'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 h-full overflow-y-auto pt-32 pb-20 px-4 md:px-8">
            <motion.div
              key={selectedCategory} // Force re-render on category change to fix visibility bug
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto"
            >
              <AnimatePresence mode='popLayout'>
                {filteredProducts.map((product) => {
                  const cartItem = cart.find(item => item.id === product.id);
                  return (
                    <motion.div
                      key={product.id}
                      layout
                      variants={itemVariants}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="group relative bg-[#0a0a0a]/80 backdrop-blur-sm border border-[#00ff41]/20 p-6 flex flex-col gap-4 overflow-hidden rounded-xl shadow-[0_0_15px_rgba(0,255,65,0.05)] hover:shadow-[0_0_30px_rgba(0,255,65,0.2)] transition-all duration-300 cursor-pointer"
                    >
                      {/* Ether Hover Effect (Local) */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                          <div className="absolute inset-0 bg-gradient-to-b from-[#00ff41]/5 to-transparent"></div>
                          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#00ff41]/10 to-transparent"></div>
                      </div>

                      <div className="flex justify-between items-start relative z-10">
                          <div className="p-4 bg-[#00ff41]/5 rounded-xl text-[#00ff41] group-hover:text-white transition-colors border border-[#00ff41]/10 group-hover:border-[#00ff41]/30">
                              {product.icon}
                          </div>
                          <span className="text-lg md:text-xl font-bold text-white font-mono">{product.price}</span>
                      </div>

                      <div className="relative z-10">
                          <h3 className="text-lg md:text-xl font-bold mb-2 text-white group-hover:text-[#00ff41] transition-colors">{product.name}</h3>
                          <p className="text-[#00ff41]/60 text-sm leading-relaxed line-clamp-2 md:line-clamp-none">{product.description}</p>
                      </div>

                      <div className="mt-auto w-full relative z-10">
                        {cartItem ? (
                           <div className="flex items-center justify-between bg-[#00ff41]/10 border border-[#00ff41]/50 p-1 rounded-lg">
                              <button
                                onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, -1); }}
                                className="p-2 hover:bg-[#00ff41] hover:text-black transition-colors rounded-full"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-bold font-mono text-[#00ff41]">{cartItem.quantity}</span>
                              <button
                                onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, 1); }}
                                className="p-2 hover:bg-[#00ff41] hover:text-black transition-colors rounded-full"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                           </div>
                        ) : (
                          <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                              className={`w-full py-3 border font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 rounded-full text-sm md:text-base
                                ${addedFeedback === product.id
                                  ? 'bg-[#00ff41] text-black border-[#00ff41] shadow-[0_0_20px_rgba(0,255,65,0.4)]'
                                  : 'bg-[#00ff41]/5 border-[#00ff41]/30 text-[#00ff41] hover:bg-[#00ff41] hover:text-black hover:border-[#00ff41] hover:shadow-[0_0_20px_rgba(0,255,65,0.2)]'
                                }
                              `}
                          >
                              {addedFeedback === product.id ? (
                                <>ADDED <Check className="w-4 h-4" /></>
                              ) : (
                                <><Plus className="w-4 h-4" /> Add to Cart</>
                              )}
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Cart Drawer */}
          <AnimatePresence>
            {isCartOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsCartOpen(false)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                />
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-[#050505] border-l border-[#00ff41] z-50 p-6 shadow-[-20px_0_50px_rgba(0,255,65,0.1)] flex flex-col"
                >
                    <div className="flex justify-between items-center mb-8 border-b border-[#00ff41]/30 pb-4">
                        <h2 className="text-2xl font-bold tracking-widest">CART ({cart.reduce((acc, i) => acc + i.quantity, 0)})</h2>
                        <button onClick={() => setIsCartOpen(false)} className="hover:text-white transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                        {cart.length === 0 ? (
                            <div className="text-center text-[#00ff41]/40 mt-12">
                                <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <p>CART_EMPTY</p>
                            </div>
                        ) : (
                            cart.map((item, index) => (
                                <motion.div
                                    key={`${item.id}-${index}`}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="flex justify-between items-center p-4 bg-[#00ff41]/5 border border-[#00ff41]/20 group hover:border-[#00ff41] transition-colors rounded-xl"
                                >
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white group-hover:text-[#00ff41] transition-colors">{item.name}</h4>
                                        <p className="text-sm text-[#00ff41]/60">{item.price}</p>
                                    </div>

                                    <div className="flex items-center gap-4">
                                      <div className="flex items-center border border-[#00ff41]/30 rounded-md">
                                        <button
                                          onClick={() => updateQuantity(item.id, -1)}
                                          className="p-1 hover:bg-[#00ff41] hover:text-black transition-colors rounded-l-md"
                                        >
                                          <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="px-3 font-mono text-sm">{item.quantity}</span>
                                        <button
                                          onClick={() => updateQuantity(item.id, 1)}
                                          className="p-1 hover:bg-[#00ff41] hover:text-black transition-colors rounded-r-md"
                                        >
                                          <Plus className="w-3 h-3" />
                                        </button>
                                      </div>

                                      <button
                                          onClick={() => removeFromCart(item.id)}
                                          className="text-[#00ff41]/40 hover:text-red-500 transition-colors"
                                      >
                                          <X className="w-4 h-4" />
                                      </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>

                    <div className="mt-auto pt-6 border-t border-[#00ff41]/30">
                        <div className="flex justify-between items-center mb-4 text-xl font-bold text-white">
                            <span>TOTAL</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            setIsCheckoutOpen(true);
                          }}
                          disabled={cart.length === 0}
                          className="w-full py-4 bg-[#00ff41] text-black font-bold uppercase tracking-widest hover:bg-[#00cc33] transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-full shadow-[0_0_20px_rgba(0,255,65,0.2)]"
                        >
                            PROCEED TO CHECKOUT
                        </button>
                    </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <AuthOverlay
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onLogin={() => setIsLoggedIn(true)}
          />

          <CheckoutOverlay
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cartTotal={cartTotal}
            onComplete={() => {
              setIsCheckoutOpen(false);
              setCart([]);
            }}
          />

        </motion.div>
      )}
    </AnimatePresence>
  );
};



export default StoreInterface;
