import React, { useEffect, useState } from 'react';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidePanel: React.FC<SidePanelProps> = ({ isOpen, onClose }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShowContent(true), 300);
      return () => clearTimeout(timer);
    } else {
      // Avoid synchronous setState in effect
      const timer = setTimeout(() => setShowContent(false), 0);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <>
      {/* Backdrop - Mobile Only */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-500 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Panel */}
      <div className={`fixed z-50 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
        /* Mobile: Bottom Sheet */
        bottom-0 left-0 w-full h-[85vh] border-t-2 border-[#00ff41]
        transform ${isOpen ? 'translate-y-0' : 'translate-y-full'}

        /* Desktop: Right Panel (50% width) */
        md:top-0 md:right-0 md:left-auto md:bottom-auto md:w-1/2 md:h-full md:border-l-2 md:border-t-0 md:border-[#00ff41]
        md:transform ${isOpen ? 'md:translate-x-0' : 'md:translate-x-full'}

        bg-[#050505] shadow-[-20px_0_50px_rgba(0,255,65,0.1)]
      `}>
        {/* Scanning Line Effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <div className="w-full h-[2px] bg-[#00ff41] shadow-[0_0_20px_#00ff41] animate-scanline"></div>
        </div>

        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
             style={{
               backgroundImage: 'linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)',
               backgroundSize: '40px 40px'
             }}>
        </div>

        <div className="h-full flex flex-col p-8 relative z-10">
          <div className="flex justify-between items-center mb-8 border-b border-[#00ff41]/30 pb-4">
            <h2 className="text-3xl font-mono font-bold text-[#00ff41] tracking-widest flex items-center gap-3 uppercase">
              <span className="text-white text-xl">[</span> SYSTEM_ACCESS <span className="text-white text-xl">]</span>
            </h2>
            <button
              onClick={onClose}
              className="group flex items-center gap-2 text-[#00ff41] hover:text-white transition-colors font-mono uppercase text-sm tracking-wider"
            >
              <span className="border border-[#00ff41] px-2 group-hover:bg-[#00ff41] group-hover:text-black transition-all">X</span>
            </button>
          </div>

          <div className={`flex-1 overflow-y-auto space-y-8 font-mono transition-opacity duration-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}>

            {/* Products Section */}
            <div>
                <h3 className="text-[#00ff41] text-xl font-bold mb-4 border-l-4 border-[#00ff41] pl-3 uppercase tracking-widest">
                    Cyber_Arsenal
                </h3>
                <div className="grid gap-4">
                    {[
                        { name: "WiFi Pineapple", price: "$199.99", desc: "Advanced wireless auditing tool." },
                        { name: "Rubber Ducky", price: "$49.99", desc: "Keystroke injection tool." },
                        { name: "Proxmark3", price: "$350.00", desc: "RFID/NFC analysis tool." }
                    ].map((item, i) => (
                        <div key={i} className="bg-[#00ff41]/5 border border-[#00ff41]/20 p-4 hover:bg-[#00ff41]/10 transition-colors group cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-white font-bold tracking-wider group-hover:text-[#00ff41] transition-colors">{item.name}</span>
                                <span className="text-[#00ff41] font-mono">{item.price}</span>
                            </div>
                            <p className="text-[#00ff41]/60 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Training Section */}
            <div>
                <h3 className="text-[#00ff41] text-xl font-bold mb-4 border-l-4 border-[#00ff41] pl-3 uppercase tracking-widest">
                    Training_Modules
                </h3>
                <div className="space-y-4">
                     {[
                        { name: "Ethical Hacking 101", level: "Beginner", status: "Available" },
                        { name: "Advanced Pen-Testing", level: "Expert", status: "Locked" },
                    ].map((module, i) => (
                        <div key={i} className="flex items-center justify-between border-b border-[#00ff41]/20 pb-2">
                            <div>
                                <div className="text-gray-200 font-bold">{module.name}</div>
                                <div className="text-[#00ff41]/50 text-xs uppercase">{module.level}</div>
                            </div>
                            <div className={`text-xs px-2 py-1 border ${module.status === 'Available' ? 'border-[#00ff41] text-[#00ff41]' : 'border-red-500 text-red-500'}`}>
                                {module.status}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 p-6 border border-[#00ff41] bg-black relative">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff41] to-transparent"></div>
              <p className="text-[#00ff41] text-xs mb-3 font-bold tracking-widest">&gt;&gt; SYSTEM_LOG_STREAM</p>
              <div className="text-[#00ff41]/70 text-xs font-mono leading-relaxed space-y-1">
                <p>&gt; Establishing secure connection...</p>
                <p>&gt; Loading inventory database...</p>
                <p>&gt; Verifying user credentials...</p>
                <p className="text-white animate-pulse">&gt; ACCESS_GRANTED</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SidePanel;
