import { AnimatePresence, motion, Variants } from 'framer-motion';
import { Check, CreditCard, Lock, X } from 'lucide-react';
import React, { useState } from 'react';

interface CheckoutOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  cartTotal: number;
  onComplete: () => void;
}

const CheckoutOverlay: React.FC<CheckoutOverlayProps> = ({ isOpen, onClose, cartTotal, onComplete }) => {
  const [step, setStep] = useState(1); // 1: Contact, 2: Shipping, 3: Payment, 4: Review
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleComplete = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onComplete();
    }, 3000); // Simulate processing
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const contentVariants: Variants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { type: "spring", damping: 25, stiffness: 300 } },
    exit: { scale: 0.9, opacity: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
        >
          <motion.div
            variants={contentVariants}
            className="w-full max-w-2xl bg-[#050505] border border-[#00ff41] shadow-[0_0_50px_rgba(0,255,65,0.2)] overflow-hidden relative rounded-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-[#00ff41]/30 bg-[#00ff41]/5">
              <h2 className="text-2xl font-mono font-bold text-[#00ff41] tracking-widest flex items-center gap-3">
                <span className="animate-pulse">_</span>SECURE_CHECKOUT
              </h2>
              <button onClick={onClose} className="text-[#00ff41] hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex justify-between px-12 py-4 border-b border-[#00ff41]/20 bg-black">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-500 ${step >= s ? 'bg-[#00ff41] text-black' : 'bg-[#00ff41]/10 text-[#00ff41]/50'}`}>
                    {step > s ? <Check className="w-4 h-4" /> : s}
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider ${step >= s ? 'text-[#00ff41]' : 'text-[#00ff41]/30'}`}>
                    {s === 1 ? 'Contact' : s === 2 ? 'Ship' : s === 3 ? 'Pay' : 'Review'}
                  </span>
                </div>
              ))}
            </div>

            {/* Content */}
            <div className="p-8 h-[400px] overflow-y-auto font-mono">
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-white text-xl font-bold mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div>
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Email Address</label>
                        <input type="email" placeholder="user@example.com" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Phone Number</label>
                        <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-white text-xl font-bold mb-4">Shipping Address</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Full Name</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Address</label>
                        <input type="text" placeholder="123 Cyber Lane" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">City</label>
                        <input type="text" placeholder="Night City" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">ZIP Code</label>
                        <input type="text" placeholder="10101" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-white text-xl font-bold mb-4">Payment Method</h3>
                  <div className="p-4 border border-[#00ff41] bg-[#00ff41]/5 mb-6 flex items-center gap-4 rounded-lg">
                    <Lock className="w-5 h-5 text-[#00ff41]" />
                    <span className="text-xs text-[#00ff41]/80">Transactions are end-to-end encrypted and secured by blockchain verification.</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                        <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Card Number</label>
                        <div className="relative">
                            <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-black border border-[#00ff41]/30 p-3 pl-12 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00ff41]/50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">Expiry</label>
                            <input type="text" placeholder="MM/YY" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                        </div>
                        <div>
                            <label className="block text-[#00ff41]/70 text-xs uppercase mb-2">CVC</label>
                            <input type="text" placeholder="123" className="w-full bg-black border border-[#00ff41]/30 p-3 text-[#00ff41] focus:outline-none focus:border-[#00ff41] transition-colors rounded-lg" />
                        </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6 text-center">
                  {isProcessing ? (
                    <div className="flex flex-col items-center justify-center h-full py-12">
                        <div className="w-16 h-16 border-4 border-[#00ff41] border-t-transparent rounded-full animate-spin mb-6"></div>
                        <p className="text-[#00ff41] font-mono animate-pulse">VERIFYING_TRANSACTION...</p>
                        <div className="mt-4 text-xs text-[#00ff41]/50 font-mono">
                            <p>Handshaking with node [73.22.11.9]</p>
                            <p>Encrypting payload...</p>
                        </div>
                    </div>
                  ) : (
                    <>
                        <h3 className="text-white text-xl font-bold mb-4">Order Summary</h3>
                        <div className="bg-[#00ff41]/5 border border-[#00ff41]/20 p-6 mb-6 rounded-xl">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[#00ff41]/70">Subtotal</span>
                                <span className="text-white">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[#00ff41]/70">Shipping</span>
                                <span className="text-white">$0.00</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[#00ff41]/70">Tax</span>
                                <span className="text-white">${(cartTotal * 0.1).toFixed(2)}</span>
                            </div>
                            <div className="border-t border-[#00ff41]/30 my-4"></div>
                            <div className="flex justify-between items-center text-xl font-bold">
                                <span className="text-[#00ff41]">TOTAL</span>
                                <span className="text-white">${(cartTotal * 1.1).toFixed(2)}</span>
                            </div>
                        </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {!isProcessing && (
                <div className="p-6 border-t border-[#00ff41]/30 bg-black flex justify-between">
                {step > 1 ? (
                    <button onClick={() => setStep(step - 1)} className="px-6 py-3 text-[#00ff41] hover:text-white font-mono uppercase tracking-wider text-sm rounded-lg">
                    Back
                    </button>
                ) : <div></div>}

                <button
                    onClick={step === 4 ? handleComplete : handleNext}
                    className="px-8 py-3 bg-[#00ff41] text-black font-bold font-mono uppercase tracking-widest hover:bg-[#00cc33] transition-colors shadow-[0_0_20px_rgba(0,255,65,0.3)] rounded-lg"
                >
                    {step === 4 ? 'Confirm Payment' : 'Next Step'}
                </button>
                </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutOverlay;
