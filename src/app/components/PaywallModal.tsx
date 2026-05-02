// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { Crown, ArrowRight, X } from "lucide-react";

// interface PaywallModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onConfirm: () => void;
// }

// export default function PaywallModal({ isOpen, onClose, onConfirm }: PaywallModalProps) {
//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           {/* Glassmorphism Backdrop */}
//           <motion.div 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={onClose}
//             className="absolute inset-0 bg-black/80 backdrop-blur-sm"
//           />

//           {/* Modal Card */}
//           <motion.div 
//             initial={{ scale: 0.9, opacity: 0, y: 20 }}
//             animate={{ scale: 1, opacity: 1, y: 0 }}
//             exit={{ scale: 0.9, opacity: 0, y: 20 }}
//             className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900 p-8 shadow-2xl"
//           >
//             <div className="absolute top-0 right-0 p-6">
//               <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             <div className="flex flex-col items-center text-center space-y-6">
//               <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20 text-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
//                 <Crown className="h-8 w-8" />
//               </div>

//               <div className="space-y-2">
//                 <h2 className="text-2xl font-black text-white tracking-tight">Unlock Personalized Intelligence</h2>
//                 <p className="text-slate-400 text-sm leading-relaxed">
//                   To customize your news feed and access tailored summaries, a small integration fee is required.
//                 </p>
//               </div>

//               <div className="w-full pt-4 space-y-3">
//                 <button 
//                   onClick={onConfirm}
//                   className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]"
//                 >
//                   Continue to Payment
//                   <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//                 </button>
                
//                 <button 
//                   onClick={onClose}
//                   className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-300 transition-colors"
//                 >
//                   Maybe later
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }