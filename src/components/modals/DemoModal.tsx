import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const mobileSlides = [
    "/images/demos/1.png",
    "/images/demos/2.png",
    "/images/demos/3.png",
    "/images/demos/4.png",
    "/images/demos/5.png",
    "/images/demos/6.png",
    "/images/demos/7.png",
  ];

  const desktopImage = "/images/demos/seguimiento_de_abonados.png";

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % mobileSlides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? mobileSlides.length - 1 : prev - 1
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full md:max-w-4xl mx-2 md:mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Botón cerrar */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-md transition-all"
            >
              <X size={24} className="text-slate-900" />
            </button>

            {/* Desktop - Imagen grande */}
            <div className="hidden md:flex items-center justify-center bg-slate-100">
              <img
                src={desktopImage}
                alt="Demo seguimiento de abonados"
                className="w-full h-auto max-h-[96vh] object-contain"
              />
            </div>

            {/* Mobile - Carrusel */}
            <div className="md:hidden">
              <div className="relative w-full bg-slate-100 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentSlide}
                    src={mobileSlides[currentSlide]}
                    alt={`Demo slide ${currentSlide + 1}`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-auto max-h-[72vh] object-contain"
                  />
                </AnimatePresence>

                {/* Controles del carrusel */}
                <div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                  <button
                    onClick={handlePrev}
                    className="pointer-events-auto p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all"
                  >
                    <ChevronLeft size={24} className="text-slate-900" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="pointer-events-auto p-2 bg-white/80 hover:bg-white rounded-full shadow-md transition-all"
                  >
                    <ChevronRight size={24} className="text-slate-900" />
                  </button>
                </div>

                {/* Indicadores */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {mobileSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentSlide
                          ? "bg-blue-600 w-8"
                          : "bg-white/60 w-2"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Contador de slides */}
              <div className="bg-white p-4 text-center text-sm text-slate-600">
                Slide {currentSlide + 1} de {mobileSlides.length}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
