import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaDiceSix } from "react-icons/fa";

import img from "./assets/chain.png";
import img1 from "./assets/my1.png";
import img2 from "./assets/my2.png";
import img3 from "./assets/my3.png";
import img4 from "./assets/my4.png";
import img5 from "./assets/my5.png";
import logo from './assets/image.png';

/* -------------------------- 🌟 Charm Item -------------------------- */
const CharmItem = ({ charm, angle, rotation, shrink, justAdded }) => {
  const screenWidth = window.innerWidth;
  let baseRadius = 0;
  let hangOffset = 0;

  if (screenWidth < 400) {
    baseRadius = shrink ? 32 : 86;
    hangOffset = shrink ? 20 : 20;
  } else if (screenWidth < 480) {
    baseRadius = shrink ? 38 : 86;
    hangOffset = shrink ? 9 : 20;
  } else if (screenWidth < 580) {
    baseRadius = shrink ? 45 : 90;
    hangOffset = shrink ? 5 : 20;
  } else if (screenWidth < 830) {
    baseRadius = shrink ? 55 : 140;
    hangOffset = shrink ? 5 : 20;
  } else if (screenWidth < 890) {
    baseRadius = shrink ? 55 : 120;
    hangOffset = shrink ? 5 : 20;
  } else if (screenWidth < 1024) {
    baseRadius = shrink ? 55 : 100;
    hangOffset = shrink ? 5 : 20;
  } else {
    baseRadius = shrink ? 55 : 120;
    hangOffset = shrink ? 5 : 20;
  }

  const outerRadius = baseRadius + hangOffset;
  const x = Math.cos((angle * Math.PI) / 180) * outerRadius;
  const y = Math.sin((angle * Math.PI) / 180) * outerRadius;
  const rotationAngle = angle + 260;
  const charmSize = shrink ? 40 : 75;

  const swing = useSpring(0, { stiffness: 50, damping: 4 });

  useEffect(() => {
    const unsubscribe = rotation.on("change", () => {
      swing.set(50);
      setTimeout(() => swing.set(-30), 600);
      setTimeout(() => swing.set(20), 800);
      setTimeout(() => swing.set(-12), 1000);
      setTimeout(() => swing.set(6), 1200);
      setTimeout(() => swing.set(0), 1600);
    });
    return () => unsubscribe();
  }, [rotation, swing]);

  useEffect(() => {
    if (justAdded) {
      swing.set(40);
      setTimeout(() => swing.set(-30), 200);
      setTimeout(() => swing.set(20), 400);
      setTimeout(() => swing.set(-10), 600);
      setTimeout(() => swing.set(5), 800);
      setTimeout(() => swing.set(0), 1000);
    }
  }, [justAdded, swing]);

  const totalRotation = useTransform(swing, (s) => rotationAngle + s);

  return (
    <motion.div
      className="charm-container"
      style={{ x, y }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.img
        src={charm}
        alt="Charm"
        className="chain-charm"
        style={{
          width: charmSize,
          height: charmSize,
          rotate: totalRotation,
        }}
      />
    </motion.div>
  );
};

/* -------------------------- 🎲 Dice Button -------------------------- */
const DiceButton = ({ selectedCharms, setSelectedCharms }) => {
  const [isRolling, setIsRolling] = useState(false);
  const allCharms = [img1, img2, img3, img4, img5];

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);

    const availableCharms = allCharms.filter(c => !selectedCharms.includes(c));
    if (availableCharms.length === 0) {
      setIsRolling(false);
      return;
    }

    const randomCharm = availableCharms[Math.floor(Math.random() * availableCharms.length)];
    setTimeout(() => {
      setSelectedCharms(prev => [...prev, randomCharm].slice(-8));
      setIsRolling(false);
    }, 800);
  };

  return (
    <div className="pop-up">
      <button className={`dice-btn ${isRolling ? "rolling" : ""}`} onClick={rollDice} disabled={isRolling}>
        <div className="dice">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className={`dice-face face-${n}`}>
              {[...Array(n)].map((_, i) => (
                <div key={i} className="dot"></div>
              ))}
            </div>
          ))}
        </div>
      </button>
    </div>
  );
};

/* -------------------------- 💫 Main Logo Animation -------------------------- */
const LogoAnimation = ({ selectedImage }) => {
  const [showStars, setShowStars] = useState(true);
  const [fadeStars, setFadeStars] = useState(false);
  const [starPositions, setStarPositions] = useState([]);
  const [sh, setSh] = useState(false);
  const [isFixed, setIsFixed] = useState(false);
  const [shrink, setShrink] = useState(false);
  const [selectedCharms, setSelectedCharms] = useState([]);

  const rotation = useMotionValue(0);
  const barRef = useRef(null);
  const startY = useRef(null);

  /* -------------------- Drag-up/down charm bar -------------------- */
  const handlemydown = () => { setSh(true); setShrink(false); setIsFixed(false); };
  const handlemyup = () => { setSh(false); setShrink(true); setIsFixed(true); };
  const handleBarDrag = (diff) => { if (diff > 40) handlemydown(); else if (diff < -40) handlemyup(); };
  const resetDrag = () => {
    startY.current = null;
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
  };
  const onMouseDown = (e) => { if (e.target.closest(".charm-btn")) return; startY.current = e.clientY; window.addEventListener("mousemove", onMouseMove); window.addEventListener("mouseup", onMouseUp); };
  const onMouseMove = (e) => { if (startY.current === null) return; handleBarDrag(e.clientY - startY.current); };
  const onMouseUp = () => resetDrag();
  const onTouchStart = (e) => { if (e.target.closest(".charm-btn")) return; startY.current = e.touches[0].clientY; window.addEventListener("touchmove", onTouchMove, { passive: false }); window.addEventListener("touchend", onTouchEnd); };
  const onTouchMove = (e) => { if (startY.current === null) return; e.preventDefault(); handleBarDrag(e.touches[0].clientY - startY.current); };
  const onTouchEnd = () => resetDrag();

  /* -------------------- Chain rotation (fixed) -------------------- */
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);

  const handleDragStart = (clientX) => {
    isDragging.current = true;
    startX.current = clientX;
    startRotation.current = rotation.get();
    window.addEventListener("mousemove", handleDragMoveMouse);
    window.addEventListener("mouseup", handleDragEndMouse);
    window.addEventListener("touchmove", handleDragMoveTouch, { passive: false });
    window.addEventListener("touchend", handleDragEndTouch);
  };

  const handleDragMoveMouse = (e) => { if (!isDragging.current) return; rotation.set(startRotation.current + (e.clientX - startX.current) * 0.8); };
  const handleDragMoveTouch = (e) => { if (!isDragging.current) return; e.preventDefault(); rotation.set(startRotation.current + (e.touches[0].clientX - startX.current) * 0.8); };
  const handleDragEndMouse = () => { isDragging.current = false; window.removeEventListener("mousemove", handleDragMoveMouse); window.removeEventListener("mouseup", handleDragEndMouse); };
  const handleDragEndTouch = () => { isDragging.current = false; window.removeEventListener("touchmove", handleDragMoveTouch); window.removeEventListener("touchend", handleDragEndTouch); };

  const handleMouseDownChain = (e) => { if (barRef.current?.contains(e.target)) return; e.preventDefault(); handleDragStart(e.clientX); };
  const handleTouchStartChain = (e) => { if (barRef.current?.contains(e.target)) return; handleDragStart(e.touches[0].clientX); };
  const handleMouseMoveChain = (e) => handleDragMoveMouse(e);
  const handleTouchMoveChain = (e) => handleDragMoveTouch(e);
  const handleMouseUpChain = () => handleDragEndMouse();
  const handleTouchEndChain = () => handleDragEndTouch();

  /* -------------------- Stars -------------------- */
  useEffect(() => {
    const sparkleCount = 25;
    const positions = Array.from({ length: sparkleCount }, () => ({
      size: Math.random() * 12 + 10,
      duration: Math.random() * 1.8 + 1.5,
      delay: Math.random() * 1.5,
      opacity: Math.random() * 0.5 + 0.5,
      top: Math.random() * 100,
      left: Math.random() * 100,
    }));
    setStarPositions(positions);
    const fadeTimer = setTimeout(() => setFadeStars(true), 4000);
    const removeTimer = setTimeout(() => setShowStars(false), 5000);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  /* -------------------- Selected charms -------------------- */
  useEffect(() => {
    if (selectedImage) {
      setSelectedCharms((prev) => { if (prev.includes(selectedImage)) return prev; return [...prev, selectedImage].slice(-8); });
    }
  }, [selectedImage]);

  /* -------------------- Scroll shrink -------------------- */
  useEffect(() => {
    const handleScroll = () => { if (window.scrollY > 150) { setShrink(true); setIsFixed(true); setSh(false); } else { setShrink(false); setIsFixed(false); } };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="logo-charm-section">
        <section className={`logo-section ${shrink ? "shrink" : ""} ${sh ? "sh" : ""}`}>
          <div
            className="animation-container"
            onMouseMove={handleMouseMoveChain}
            onMouseUp={handleMouseUpChain}
            onTouchMove={handleTouchMoveChain}
            onTouchEnd={handleTouchEndChain}
          >
            <motion.div
              className="chain-wrapper"
              style={{ rotate: rotation, touchAction: "none" }}
              onMouseDown={handleMouseDownChain}
              onTouchStart={handleTouchStartChain}
            >
              <img src={img} alt="Gold Chain" className="chain-image" draggable="false" />
              {selectedCharms.map((charm, index) => {
                const angle = (index / selectedCharms.length) * 360;
                return (
                  <CharmItem
                    key={index}
                    charm={charm}
                    angle={angle}
                    rotation={rotation}
                    shrink={shrink}
                    justAdded={index === selectedCharms.length - 1}
                  />
                );
              })}
            </motion.div>

            <img src={logo} alt="London Charm Logo" className="logo-fixed" draggable="false" />

            {showStars && (
              <div className={`stars ${fadeStars ? "fade-out" : ""}`}>
                {starPositions.map((pos, i) => (
                  <motion.div
                    key={i}
                    className="sparkle"
                    style={{ width: `${pos.size}px`, height: `${pos.size}px`, top: `${pos.top}vh`, left: `${pos.left}vw` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: pos.opacity }}
                    transition={{ duration: 0.6, delay: pos.delay }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Drag-up/down charm bar */}
        <div ref={barRef} className={`charm-bar ${isFixed ? "fixed" : ""} ${sh ? "fr" : ""}`} onMouseDown={onMouseDown} onTouchStart={onTouchStart}>
          <div className="charm-content">
            <button className="charm-btn" onClick={(e) => e.stopPropagation()}>CHARMS BY STYLE E<span style={{ opacity: 0.85 }}>▼</span></button>
            <div className="recent-picks">
              <div className="charm-list">
                <img src={img1} alt="Charm" />
                <img src={img2} alt="Charm" />
                <img src={img3} alt="Charm" />
                <img src={img4} alt="Charm" />
                <img src={img5} alt="Charm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ludo-btn">
        <DiceButton selectedCharms={selectedCharms} setSelectedCharms={setSelectedCharms} />
      </div>
    </>
  );
};

export default LogoAnimation;
