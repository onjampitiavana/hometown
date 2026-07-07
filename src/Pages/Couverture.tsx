import { motion } from "framer-motion";
import { BiMoon } from "react-icons/bi";
import { FiStar } from "react-icons/fi";
import { GiSparkles } from "react-icons/gi";
function Couverture() {
  const particles = Array.from({ length: 18 });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-black flex items-center justify-center overflow-hidden relative">
      {particles.map((_, i) => (
        <motion.div key={i} className="absolute w-2 h-2 rounded-full bg-yellow-300"
          initial={{ x: Math.random() * window.innerWidth,  y: Math.random() * window.innerHeight, opacity: 0,  scale: 0,}}
          animate={{
            y: [null, -40, 40, -20],
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute w-[450px] h-[450px] rounded-full bg-purple-600 blur-[120px]"
      />

      <motion.div
        initial={{ rotateY: -15 }}
        animate={{
          rotateY: [-10, 10, -10],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative perspective-1000"
      >
        <div className="w-[360px] h-[540px] rounded-xl bg-gradient-to-br from-purple-900 via-indigo-950 to-slate-950 border border-yellow-500 shadow-[0_0_60px_rgba(255,215,0,.3)] overflow-hidden relative">

          {/* Texture */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:22px_22px]" />

          {/* Bordure */}
          <div className="absolute inset-5 border border-yellow-500 rounded-lg"></div>

          {/* Décor haut */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-12 left-1/2 -translate-x-1/2"
          >
            <FiStar
              size={70}
              className="text-yellow-300 drop-shadow-[0_0_20px_gold]"
            />
          </motion.div>

          {/* Cercle magique */}
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-32 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full border-2 border-yellow-400"
          >
            <div className="absolute inset-3 rounded-full border border-yellow-300"></div>
            <div className="absolute inset-8 rounded-full border border-purple-300"></div>
          </motion.div>

          {/* Icône */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="absolute top-44 left-1/2 -translate-x-1/2"
          >
            <GiSparkles
              size={70}
              className="text-yellow-300 drop-shadow-[0_0_20px_gold]"
            />
          </motion.div>

          {/* Titre */}
          <div className="absolute bottom-36 w-full text-center">
            <motion.h1
              animate={{
                textShadow: [
                  "0 0 8px #FFD700",
                  "0 0 20px #FFD700",
                  "0 0 8px #FFD700",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-5xl font-serif tracking-widest text-yellow-300"
            >
              Hometown
            </motion.h1>

            <p className="text-yellow-100 tracking-[8px] mt-4 uppercase text-sm">
              Book of Magic
            </p>
          </div>

          {/* Symbole bas */}
          <motion.div
            animate={{
              y: [-4, 4, -4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="absolute bottom-14 left-1/2 -translate-x-1/2"
          >
            <BiMoon size={45} className="text-yellow-300" />
          </motion.div>

          {/* Reflet */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"></div>
        </div>
      </motion.div>
    </div>
  );
}

export default Couverture;