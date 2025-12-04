import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, X } from 'lucide-react';
import React, { useState } from 'react';

interface AuthOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

const AuthOverlay: React.FC<AuthOverlayProps> = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="w-full max-w-md bg-[#050505] border border-[#00ff41] shadow-[0_0_50px_rgba(0,255,65,0.2)] relative overflow-hidden rounded-2xl"
          >
             {/* Scanning Line Effect */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
                <div className="w-full h-[2px] bg-[#00ff41] shadow-[0_0_20px_#00ff41] animate-scanline"></div>
            </div>

            <button onClick={onClose} className="absolute top-4 right-4 text-[#00ff41] hover:text-white transition-colors z-10">
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-mono font-bold text-white tracking-tighter mb-2">
                  {isLogin ? 'SYSTEM_LOGIN' : 'NEW_OPERATOR'}
                </h2>
                <p className="text-[#00ff41]/60 text-xs uppercase tracking-widest">
                  {isLogin ? 'Enter Credentials to Access Node' : 'Register for Encrypted Access'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00ff41]/50 group-focus-within:text-[#00ff41] transition-colors" />
                    <input
                      type="email"
                      placeholder="OPERATOR_ID (EMAIL)"
                      className="w-full bg-black/50 border border-[#00ff41]/30 p-4 pl-12 text-[#00ff41] placeholder-[#00ff41]/30 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_20px_rgba(0,255,65,0.1)] transition-all font-mono rounded-lg"
                      required
                    />
                  </div>

                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00ff41]/50 group-focus-within:text-[#00ff41] transition-colors" />
                    <input
                      type="password"
                      placeholder="ACCESS_KEY (PASSWORD)"
                      className="w-full bg-black/50 border border-[#00ff41]/30 p-4 pl-12 text-[#00ff41] placeholder-[#00ff41]/30 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_20px_rgba(0,255,65,0.1)] transition-all font-mono rounded-lg"
                      required
                    />
                  </div>

                  {!isLogin && (
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00ff41]/50 group-focus-within:text-[#00ff41] transition-colors" />
                        <input
                        type="password"
                        placeholder="CONFIRM_KEY"
                        className="w-full bg-black/50 border border-[#00ff41]/30 p-4 pl-12 text-[#00ff41] placeholder-[#00ff41]/30 focus:outline-none focus:border-[#00ff41] focus:shadow-[0_0_20px_rgba(0,255,65,0.1)] transition-all font-mono rounded-lg"
                        required
                        />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#00ff41] text-black font-bold py-4 uppercase tracking-widest hover:bg-[#00cc33] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-[0_0_20px_rgba(0,255,65,0.3)]"
                >
                  {isLoading ? (
                    <span className="animate-pulse">AUTHENTICATING...</span>
                  ) : (
                    <>
                      {isLogin ? 'ACCESS_SYSTEM' : 'INITIALIZE_ACCOUNT'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#00ff41]/60 text-xs hover:text-[#00ff41] hover:underline underline-offset-4 transition-colors uppercase tracking-wider"
                >
                  {isLogin ? 'Request New Access Key' : 'Already have credentials?'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AuthOverlay;
