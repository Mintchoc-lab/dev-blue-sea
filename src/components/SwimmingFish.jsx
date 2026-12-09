import { useEffect, useRef, useState } from 'react';
import { Sparkles, Fish, Plus, RotateCcw, X, Cookie, Trash2, Menu } from 'lucide-react';

const initialCreatures = [
  {
    id: 'fish-1',
    art: '><)))*>',
    reply: 'bloop~',
    colorKey: 'cyan',
    top: 26,
    left: 58,
    sizeClass: 'text-base sm:text-xl',
    loopClass: 'animate-fish-loop-right',
    mealsEaten: 0,
    level: 1,
  },
  {
    id: 'fish-2',
    art: '>-)>>>°>',
    reply: 'swim!',
    colorKey: 'aqua',
    top: 42,
    left: 76,
    sizeClass: 'text-xs sm:text-sm',
    loopClass: 'animate-fish-loop-left',
    mealsEaten: 0,
    level: 1,
  },
  {
    id: 'fish-3',
    art: '<(((*><',
    reply: 'bubble~',
    colorKey: 'mint',
    top: 15,
    left: 72,
    sizeClass: 'text-base sm:text-xl',
    loopClass: 'animate-fish-loop-left',
    mealsEaten: 0,
    level: 1,
  },
  {
    id: 'kaomoji-1',
    art: '(・◡・)',
    reply: 'hi there!',
    colorKey: 'pearl',
    top: 18,
    left: 24,
    sizeClass: 'text-xs sm:text-sm',
    loopClass: 'animate-gentle-patrol',
    mealsEaten: 0,
    level: 1,
  },
];

const fishPresets = [
  { label: 'Classic', art: '><)))*>', reply: 'bloop~' },
  { label: 'Puffer', art: '<(((*><', reply: 'puff~' },
  { label: 'Ribbon', art: '>-)>>>°>', reply: 'glide!' },
  { label: 'Finny', art: '><^)))*>', reply: 'splash!' },
  { label: 'Cute', art: '(・◡・)', reply: 'hi!' },
  { label: 'Crab', art: '(V)(°,,,,°)(V)', reply: 'snip~' },
];

// ตอนปิดไฟ (!lampOn) จะเรืองแสงเด่นชัดกว่าตอนเปิดไฟ (lampOn)
const colorThemes = {
  cyan: {
    label: 'Cyan Glow',
    darkGlow:
      'text-cyan-100 hover:text-white drop-shadow-[0_0_13px_rgba(34,211,238,0.95)] drop-shadow-[0_0_4px_rgba(255,255,255,0.75)]',
    lightGlow:
      'text-cyan-50/75 hover:text-white drop-shadow-[0_0_5px_rgba(165,243,252,0.45)]',
    swatch: 'bg-cyan-300',
  },
  aqua: {
    label: 'Deep Sky',
    darkGlow:
      'text-sky-100 hover:text-white drop-shadow-[0_0_13px_rgba(56,189,248,0.95)] drop-shadow-[0_0_4px_rgba(224,242,254,0.7)]',
    lightGlow:
      'text-sky-50/75 hover:text-white drop-shadow-[0_0_5px_rgba(186,230,253,0.45)]',
    swatch: 'bg-sky-300',
  },
  mint: {
    label: 'Mint Sea',
    darkGlow:
      'text-teal-100 hover:text-white drop-shadow-[0_0_13px_rgba(45,212,191,0.95)] drop-shadow-[0_0_4px_rgba(204,251,241,0.7)]',
    lightGlow:
      'text-teal-50/75 hover:text-white drop-shadow-[0_0_5px_rgba(153,246,228,0.45)]',
    swatch: 'bg-teal-300',
  },
  pearl: {
    label: 'Pearl White',
    darkGlow:
      'text-white drop-shadow-[0_0_13px_rgba(255,255,255,0.95)] drop-shadow-[0_0_5px_rgba(186,230,253,0.65)]',
    lightGlow:
      'text-white/80 hover:text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]',
    swatch: 'bg-white',
  },
  berry: {
    label: 'Coral Pink',
    darkGlow:
      'text-pink-100 hover:text-white drop-shadow-[0_0_13px_rgba(244,114,182,0.95)] drop-shadow-[0_0_4px_rgba(252,231,243,0.7)]',
    lightGlow:
      'text-pink-50/75 hover:text-white drop-shadow-[0_0_5px_rgba(251,207,232,0.45)]',
    swatch: 'bg-pink-300',
  },
};

const loopPool = [
  'animate-fish-loop-right',
  'animate-fish-loop-left',
  'animate-gentle-patrol',
];

const sizeOptions = [
  { label: 'S', className: 'text-xs sm:text-sm' },
  { label: 'M', className: 'text-base sm:text-lg' },
  { label: 'L', className: 'text-lg sm:text-2xl' },
];

const foodChoices = [1, 3, 5, 10];
const foodGlyphs = ['•', '*', '°'];
const eatWords = ['nom~', 'yum!', 'munch~', 'tasty!'];
const MEALS_PER_LEVEL = 2;
const MAX_LEVEL = 5;
const MAX_CREATURES = 30;

function getFatScale(level = 1) {
  const clamped = Math.min(Math.max(level, 1), MAX_LEVEL);
  return 1 + (clamped - 1) * 0.18;
}

function makeCreature({ art, reply, colorKey, sizeClass, loopClass }) {
  const topPercent = Math.floor(16 + Math.random() * 58);
  const leftPercent = Math.floor(14 + Math.random() * 70);

  return {
    id: `fish-${Math.random().toString(36).slice(2, 10)}`,
    art: art.trim() || '><)))*>',
    reply: reply.trim() || 'bloop~',
    colorKey,
    top: topPercent,
    left: leftPercent,
    sizeClass,
    loopClass: loopClass || loopPool[Math.floor(Math.random() * loopPool.length)],
    mealsEaten: 0,
    level: 1,
  };
}

export default function SwimmingFish({ lampOn = false }) {
  const [creatures, setCreatures] = useState(initialCreatures);
  const [activeId, setActiveId] = useState(null);
  const [eatSpeech, setEatSpeech] = useState({});
  const [chaseOffsets, setChaseOffsets] = useState({});
  const [foods, setFoods] = useState([]);
  const [foodAmount, setFoodAmount] = useState(5);
  const [command, setCommand] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [builderOpen, setBuilderOpen] = useState(false);

  const [customArt, setCustomArt] = useState('><)))*>');
  const [customReply, setCustomReply] = useState('bloop~');
  const [customColor, setCustomColor] = useState('cyan');
  const [customSize, setCustomSize] = useState(sizeOptions[1].className);

  const containerRef = useRef(null);
  const idSeqRef = useRef(0);
  const pokeTimerRef = useRef(null);
  const speechTimersRef = useRef({});
  const simIntervalRef = useRef(null);

  const liveFoodsRef = useRef([]);
  const fishMotionRef = useRef({});
  const creaturesRef = useRef(creatures);

  useEffect(() => {
    creaturesRef.current = creatures;
  }, [creatures]);

  useEffect(() => {
    const speechTimers = speechTimersRef.current;
    return () => {
      window.clearTimeout(pokeTimerRef.current);
      window.clearInterval(simIntervalRef.current);
      Object.values(speechTimers).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const showEatSpeech = (fishId, text) => {
    setEatSpeech((prev) => ({ ...prev, [fishId]: text }));
    window.clearTimeout(speechTimersRef.current[fishId]);
    speechTimersRef.current[fishId] = window.setTimeout(() => {
      setEatSpeech((prev) => {
        const next = { ...prev };
        delete next[fishId];
        return next;
      });
    }, 1600);
  };

  const handleFishAteFood = (fishId, fishIdx, eatCount) => {
    const nextLevel = Math.min(
      MAX_LEVEL,
      1 + Math.floor(eatCount / MEALS_PER_LEVEL)
    );

    setCreatures((prev) =>
      prev.map((item) => {
        if (item.id !== fishId) return item;
        const leveledUp = nextLevel > (item.level || 1);
        if (leveledUp) {
          showEatSpeech(fishId, `LV.${nextLevel} chonk~`);
        } else {
          showEatSpeech(fishId, eatWords[(fishIdx + eatCount) % eatWords.length]);
        }
        return {
          ...item,
          mealsEaten: eatCount,
          level: nextLevel,
        };
      })
    );
  };

  const ensureSimulationLoop = () => {
    if (simIntervalRef.current) return;

    simIntervalRef.current = window.setInterval(() => {
      const rect = containerRef.current?.getBoundingClientRect();
      const boxWidth = rect?.width || 1000;
      const boxHeight = rect?.height || 600;

      let foodsChanged = false;
      liveFoodsRef.current = liveFoodsRef.current.map((food) => {
        if (food.eaten) return food;
        if (food.yPct < food.hoverTopPct) {
          foodsChanged = true;
          return {
            ...food,
            yPct: Math.min(food.hoverTopPct, food.yPct + food.fallSpeed),
          };
        }
        return food;
      });

      const availableFoods = liveFoodsRef.current.filter((f) => !f.eaten);
      const nextOffsets = {};
      let anyFishActive = false;
      const currentCreatures = creaturesRef.current;

      currentCreatures.forEach((fish, fishIdx) => {
        if (!fishMotionRef.current[fish.id]) {
          fishMotionRef.current[fish.id] = {
            curX: 0,
            curY: 0,
            faceLeft: false,
            eatCount: fish.mealsEaten || 0,
          };
        }
        const fm = fishMotionRef.current[fish.id];

        const fishX = (fish.left / 100) * boxWidth + fm.curX;
        const fishY = (fish.top / 100) * boxHeight + fm.curY;

        let nearestFood = null;
        let nearestDist = Infinity;

        availableFoods.forEach((food) => {
          const foodX = (food.xPct / 100) * boxWidth;
          const foodY = (food.yPct / 100) * boxHeight;
          const d = Math.hypot(foodX - fishX, foodY - fishY);
          if (d < nearestDist) {
            nearestDist = d;
            nearestFood = food;
          }
        });

        if (nearestFood) {
          anyFishActive = true;
          const foodX = (nearestFood.xPct / 100) * boxWidth;
          const foodY = (nearestFood.yPct / 100) * boxHeight;
          const dx = foodX - fishX;
          const dy = foodY - fishY;
          const dist = Math.hypot(dx, dy);

          if (dist <= 22) {
            nearestFood.eaten = true;
            foodsChanged = true;
            fm.eatCount += 1;
            handleFishAteFood(fish.id, fishIdx, fm.eatCount);
          } else {
            const speed = 3.6;
            fm.curX += (dx / dist) * Math.min(speed, dist);
            fm.curY += (dy / dist) * Math.min(speed, dist);
            fm.faceLeft = dx < -2;
          }

          nextOffsets[fish.id] = {
            dxPx: Math.round(fm.curX),
            dyPx: Math.round(fm.curY),
            faceLeft: fm.faceLeft,
            chasing: true,
          };
        } else if (Math.hypot(fm.curX, fm.curY) > 1.2) {
          anyFishActive = true;
          fm.curX *= 0.965;
          fm.curY *= 0.965;
          nextOffsets[fish.id] = {
            dxPx: Math.round(fm.curX),
            dyPx: Math.round(fm.curY),
            faceLeft: fm.curX < -2,
            chasing: false,
          };
        } else {
          fm.curX = 0;
          fm.curY = 0;
        }
      });

      liveFoodsRef.current = liveFoodsRef.current.filter((f) => !f.eaten);
      if (foodsChanged || liveFoodsRef.current.length === 0) {
        setFoods([...liveFoodsRef.current]);
      }
      setChaseOffsets(nextOffsets);

      if (!anyFishActive && liveFoodsRef.current.length === 0) {
        window.clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
        setStatusMsg('');
      }
    }, 30);
  };

  const dropFood = (amount = foodAmount) => {
    const safeAmount = Math.min(Math.max(Number(amount) || 1, 1), 15);
    setFoodAmount(safeAmount);
    idSeqRef.current += 1;
    const batchId = idSeqRef.current;

    const newFoods = Array.from({ length: safeAmount }, (_, idx) => {
      const slotSpan = 68 / safeAmount;
      const xPct = Math.round(16 + slotSpan * idx + Math.random() * Math.max(4, slotSpan * 0.45));
      const hoverTopPct = Math.floor(32 + Math.random() * 36);

      return {
        id: `food-${batchId}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
        glyph: foodGlyphs[idx % foodGlyphs.length],
        xPct,
        yPct: 9 + Math.random() * 5,
        hoverTopPct,
        fallSpeed: 0.55 + (idx % 3) * 0.1,
        eaten: false,
      };
    });

    liveFoodsRef.current = [...liveFoodsRef.current.slice(-18), ...newFoods];
    setFoods([...liveFoodsRef.current]);
    setStatusMsg(`+${safeAmount} food~`);
    ensureSimulationLoop();
  };

  const cycleFoodAmount = () => {
    const idx = foodChoices.indexOf(foodAmount);
    const next = foodChoices[(idx + 1) % foodChoices.length];
    setFoodAmount(next);
    setStatusMsg(`food qty: ${next}`);
  };

  const addCreaturesBatch = (itemsToAdd) => {
    setCreatures((prev) => {
      const availableSlots = Math.max(0, MAX_CREATURES - prev.length);
      const sliced = itemsToAdd.slice(0, availableSlots);
      if (sliced.length === 0) {
        setStatusMsg(`max ${MAX_CREATURES} in tank`);
        return prev;
      }
      setStatusMsg(`+${sliced.length} (${prev.length + sliced.length}/${MAX_CREATURES})`);
      return [...prev, ...sliced];
    });
  };

  const removeCreatureById = (id) => {
    delete fishMotionRef.current[id];
    window.clearTimeout(speechTimersRef.current[id]);
    delete speechTimersRef.current[id];
    setActiveId((prev) => (prev === id ? null : prev));
    setEatSpeech((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setChaseOffsets((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setCreatures((prev) => {
      const next = prev.filter((item) => item.id !== id);
      setStatusMsg(`-1 (${next.length}/${MAX_CREATURES})`);
      return next;
    });
  };

  const popCreatures = (count = 1) => {
    const safeCount = Math.min(Math.max(Number(count) || 1, 1), MAX_CREATURES);
    setCreatures((prev) => {
      if (prev.length === 0) {
        setStatusMsg('tank is empty');
        return prev;
      }
      const actualRemoved = Math.min(safeCount, prev.length);
      const removedItems = prev.slice(prev.length - actualRemoved);
      removedItems.forEach((item) => {
        delete fishMotionRef.current[item.id];
        window.clearTimeout(speechTimersRef.current[item.id]);
        delete speechTimersRef.current[item.id];
      });
      const next = prev.slice(0, prev.length - actualRemoved);
      setStatusMsg(`-${actualRemoved} (${next.length}/${MAX_CREATURES})`);
      return next;
    });
  };

  const handleSpawnCustom = (e) => {
    e.preventDefault();
    const newFish = makeCreature({
      art: customArt,
      reply: customReply,
      colorKey: customColor,
      sizeClass: customSize,
    });
    addCreaturesBatch([newFish]);
  };

  const spawnRandomBatch = (count = 1) => {
    const safeCount = Math.min(Math.max(count, 1), 10);
    const batch = Array.from({ length: safeCount }, () => {
      const preset = fishPresets[Math.floor(Math.random() * fishPresets.length)];
      const colorKeys = Object.keys(colorThemes);
      const randColor = colorKeys[Math.floor(Math.random() * colorKeys.length)];
      const randSize = sizeOptions[Math.floor(Math.random() * sizeOptions.length)].className;
      return makeCreature({
        art: preset.art,
        reply: preset.reply,
        colorKey: randColor,
        sizeClass: randSize,
      });
    });
    addCreaturesBatch(batch);
  };

  const resetFish = () => {
    window.clearInterval(simIntervalRef.current);
    simIntervalRef.current = null;
    liveFoodsRef.current = [];
    fishMotionRef.current = {};
    setCreatures(initialCreatures);
    setFoods([]);
    setChaseOffsets({});
    setEatSpeech({});
    setStatusMsg('reset');
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const raw = command.trim().toLowerCase();
    if (!raw) return;

    if (raw === 'clear' || raw === '/clear' || raw === 'reset' || raw === '/reset') {
      resetFish();
      setCommand('');
      return;
    }

    const popMatch = raw.match(/^\/?(?:pop|remove|del|rm)(?:\s+(\d+))?$/);
    if (popMatch) {
      const count = popMatch[1] ? parseInt(popMatch[1], 10) : 1;
      popCreatures(count);
      setCommand('');
      return;
    }

    const feedMatch = raw.match(/^\/?feed(?:\s+(\d+))?$/);
    if (feedMatch) {
      const count = feedMatch[1] ? parseInt(feedMatch[1], 10) : foodAmount;
      dropFood(count);
      setCommand('');
      return;
    }

    const match = raw.match(/^\/?(?:fish|spawn|add)?\s*\+?(\d+)?$/);
    if (match) {
      const count = match[1] ? parseInt(match[1], 10) : 1;
      spawnRandomBatch(count);
      setCommand('');
      return;
    }

    setStatusMsg('try: /fish 3, /pop, /feed 8, clear');
  };

  const handlePoke = (id) => {
    setActiveId(id);
    window.clearTimeout(pokeTimerRef.current);
    pokeTimerRef.current = window.setTimeout(() => {
      setActiveId((prev) => (prev === id ? null : prev));
    }, 950);
  };

  const isExpanded = menuOpen || builderOpen;
  const barThemeClass = lampOn
    ? 'bg-cyan-950/75 border-cyan-200/50 text-cyan-50 shadow-[0_6px_20px_rgba(2,12,27,0.5)]'
    : 'bg-slate-950/85 border-slate-500/45 text-cyan-100 shadow-[0_6px_20px_rgba(2,12,27,0.75)]';

  return (
    <>
      <div
        ref={containerRef}
        aria-label="Interactive ASCII sea creatures and food"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
      >
        <style>{`
          @keyframes fish-loop-right {
            0% { transform: translate(0px, 0px) scaleX(1); }
            22% { transform: translate(24px, -7px) scaleX(1); }
            45% { transform: translate(46px, 2px) scaleX(1); }
            50% { transform: translate(46px, 2px) scaleX(-1); }
            72% { transform: translate(22px, -5px) scaleX(-1); }
            95% { transform: translate(0px, 0px) scaleX(-1); }
            100% { transform: translate(0px, 0px) scaleX(1); }
          }

          @keyframes fish-loop-left {
            0% { transform: translate(0px, 0px) scaleX(1); }
            22% { transform: translate(-24px, 6px) scaleX(1); }
            45% { transform: translate(-46px, -3px) scaleX(1); }
            50% { transform: translate(-46px, -3px) scaleX(-1); }
            72% { transform: translate(-22px, 5px) scaleX(-1); }
            95% { transform: translate(0px, 0px) scaleX(-1); }
            100% { transform: translate(0px, 0px) scaleX(1); }
          }

          @keyframes gentle-patrol {
            0%, 100% { transform: translate(0px, 0px); }
            50% { transform: translate(18px, -7px); }
          }

          @keyframes ascii-pop {
            0% { transform: scale(1.15) rotate(-6deg); }
            50% { transform: scale(0.96) rotate(6deg); }
            100% { transform: scale(1) rotate(0deg); }
          }

          .animate-fish-loop-right { animation: fish-loop-right 14s ease-in-out infinite; }
          .animate-fish-loop-left { animation: fish-loop-left 16s ease-in-out infinite; }
          .animate-gentle-patrol { animation: gentle-patrol 9s ease-in-out infinite; }
          .animate-ascii-pop { animation: ascii-pop 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
        `}</style>

        {foods.map((food) => (
          <span
            key={food.id}
            style={{
              left: `${food.xPct}%`,
              top: `${food.yPct}%`,
            }}
            className={`absolute font-mono text-sm font-bold transition-none ${
              !lampOn
                ? 'text-amber-200 drop-shadow-[0_0_8px_rgba(253,230,138,0.95)]'
                : 'text-amber-100/90 drop-shadow-[0_0_5px_rgba(254,243,199,0.55)]'
            }`}
          >
            {food.glyph}
          </span>
        ))}

        {creatures.map((item) => {
          const isPopping = activeId === item.id;
          const chase = chaseOffsets[item.id];
          const fishLevel = item.level || 1;
          const fatScale = getFatScale(fishLevel);
          const bubbleText = isPopping
            ? `${item.reply}${fishLevel > 1 ? ` · Lv.${fishLevel}` : ''}`
            : eatSpeech[item.id];
          const palette = colorThemes[item.colorKey] || colorThemes.cyan;

          const offsetX = chase ? chase.dxPx : 0;
          const offsetY = chase ? chase.dyPx : 0;
          const scaleX = chase && chase.faceLeft ? -1 : 1;

          return (
            <div
              key={item.id}
              style={{
                top: `${item.top}%`,
                left: `${item.left}%`,
              }}
              className="absolute pointer-events-auto"
            >
              {bubbleText && (
                <div
                  style={{
                    transform: `translate(${offsetX}px, calc(${offsetY}px - 100% - 6px)) translateX(-50%)`,
                    transition: 'none',
                  }}
                  className="pointer-events-none absolute left-1/2 top-0 z-20"
                >
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-sans font-medium text-cyan-50 bg-cyan-500/35 border border-cyan-200/65 backdrop-blur-xs whitespace-nowrap">
                    {bubbleText}
                  </span>
                </div>
              )}

              <div
                style={{
                  transform: `translate(${offsetX}px, ${offsetY}px) scaleX(${scaleX})`,
                  transition: 'none',
                }}
                className={`relative flex flex-col items-center ${
                  !chase ? item.loopClass : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => handlePoke(item.id)}
                  style={{
                    transform: `scale(${fatScale})`,
                    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  title={`Lv.${fishLevel} (${item.mealsEaten || 0} eaten)`}
                  className={`font-mono font-semibold tracking-wider whitespace-pre cursor-pointer focus:outline-none ${
                    item.sizeClass
                  } ${isPopping ? 'animate-ascii-pop text-white' : ''} ${
                    !lampOn ? palette.darkGlow : palette.lightGlow
                  }`}
                >
                  {item.art}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {builderOpen && (
        <form
          onSubmit={handleSpawnCustom}
          className="pointer-events-auto fixed bottom-32 sm:bottom-30 left-4 sm:left-8 z-40 w-[calc(100vw-2rem)] max-w-72 sm:max-w-80 rounded-2xl p-3.5 border border-cyan-200/45 bg-slate-950/85 text-cyan-50 backdrop-blur-xl shadow-[0_14px_36px_rgba(2,12,27,0.85)]"
        >
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-100">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Customize Fish ({creatures.length}/{MAX_CREATURES})</span>
            </div>
            <button
              type="button"
              onClick={() => setBuilderOpen(false)}
              aria-label="Close customizer"
              className="p-1 rounded-full hover:bg-white/10 text-cyan-200/75 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mb-2.5">
            <span className="block text-[10px] uppercase tracking-wider text-cyan-200/70 mb-1">
              Species
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {fishPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setCustomArt(preset.art);
                    setCustomReply(preset.reply);
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono border truncate transition cursor-pointer ${
                    customArt === preset.art
                      ? 'bg-cyan-400/25 border-cyan-200/70 text-white'
                      : 'bg-white/5 border-cyan-200/20 text-cyan-100/75 hover:bg-white/10'
                  }`}
                  title={preset.art}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2.5">
            <div>
              <label className="block text-[10px] text-cyan-200/70 mb-1">
                ASCII Art
              </label>
              <input
                type="text"
                value={customArt}
                onChange={(e) => setCustomArt(e.target.value)}
                maxLength={18}
                className="w-full px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 border border-cyan-200/30 text-white focus:outline-none focus:border-cyan-200/75"
              />
            </div>
            <div>
              <label className="block text-[10px] text-cyan-200/70 mb-1">
                Click Bubble
              </label>
              <input
                type="text"
                value={customReply}
                onChange={(e) => setCustomReply(e.target.value)}
                maxLength={16}
                className="w-full px-2.5 py-1 rounded-lg text-xs bg-slate-900/90 border border-cyan-200/30 text-white focus:outline-none focus:border-cyan-200/75"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <span className="block text-[10px] text-cyan-200/70 mb-1">Glow</span>
              <div className="flex items-center gap-1.5">
                {Object.entries(colorThemes).map(([key, theme]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCustomColor(key)}
                    title={theme.label}
                    className={`w-4 h-4 rounded-full ${theme.swatch} cursor-pointer transition ${
                      customColor === key
                        ? 'ring-2 ring-white scale-110'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[10px] text-cyan-200/70 mb-1">Size</span>
              <div className="flex items-center gap-1">
                {sizeOptions.map((sz) => (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setCustomSize(sz.className)}
                    className={`px-2 py-0.5 rounded text-[11px] font-mono border cursor-pointer ${
                      customSize === sz.className
                        ? 'bg-cyan-400/25 border-cyan-200/70 text-white'
                        : 'bg-white/5 border-cyan-200/20 text-cyan-100/70'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 mb-2.5">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl text-xs font-medium bg-cyan-400/25 hover:bg-cyan-400/35 border border-cyan-200/60 text-white transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Release</span>
            </button>
            <button
              type="button"
              onClick={() => popCreatures(1)}
              disabled={creatures.length === 0}
              title="Remove last fish (/pop)"
              className="inline-flex items-center gap-1 py-1.5 px-2.5 rounded-xl text-xs font-medium bg-rose-500/15 hover:bg-rose-500/25 disabled:opacity-40 border border-rose-300/35 text-rose-100 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Pop</span>
            </button>
            <button
              type="button"
              onClick={resetFish}
              title="Reset tank"
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-cyan-200/25 text-cyan-100 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {creatures.length > 0 && (
            <div className="border-t border-cyan-200/15 pt-2">
              <span className="block text-[10px] uppercase tracking-wider text-cyan-200/70 mb-1">
                In Tank ({creatures.length})
              </span>
              <div className="max-h-24 overflow-y-auto space-y-1 pr-0.5">
                {creatures.map((c, idx) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-white/5 border border-cyan-200/15 text-[11px]"
                  >
                    <span className="font-mono truncate text-cyan-100">
                      #{idx + 1} {c.art}{' '}
                      <span className="font-sans text-[10px] text-cyan-200/65">
                        Lv.{c.level || 1}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCreatureById(c.id)}
                      aria-label={`Remove ${c.art}`}
                      title="Remove fish"
                      className="p-0.5 rounded hover:bg-rose-500/30 text-rose-200/80 hover:text-white transition cursor-pointer shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      )}

      {!isExpanded ? (
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open fish controls"
          title="Fish controls"
          className={`pointer-events-auto fixed bottom-20 sm:bottom-16 left-4 sm:left-8 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full border backdrop-blur-xl transition-all duration-200 cursor-pointer ${barThemeClass}`}
        >
          <Fish className="w-3.5 h-3.5 text-cyan-300" />
          <Menu className="w-3.5 h-3.5 text-cyan-100/85" />
          {statusMsg && (
            <span className="text-[10px] font-mono text-cyan-200/85 whitespace-nowrap">
              {statusMsg}
            </span>
          )}
        </button>
      ) : (
        <form
          onSubmit={handleCommandSubmit}
          className={`pointer-events-auto fixed bottom-20 sm:bottom-16 left-4 right-4 sm:right-auto sm:left-8 z-40 mx-auto sm:mx-0 w-fit max-w-[calc(100vw-2rem)] flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-full border backdrop-blur-xl transition-all duration-300 ${barThemeClass}`}
        >
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setBuilderOpen(false);
            }}
            aria-label="Collapse fish controls"
            title="Collapse"
            className="p-1 rounded-full hover:bg-white/10 text-cyan-200/80 hover:text-white transition cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={cycleFoodAmount}
            title="Change food quantity"
            className="px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold bg-amber-300/15 hover:bg-amber-300/25 border border-amber-200/35 text-amber-200 transition cursor-pointer shrink-0"
          >
            x{foodAmount}
          </button>

          <button
            type="button"
            onClick={() => dropFood(foodAmount)}
            title="Drop food (/feed)"
            className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-amber-400/15 hover:bg-amber-400/30 border border-amber-200/35 text-amber-100 transition cursor-pointer shrink-0"
          >
            <Cookie className="w-3 h-3 text-amber-300" />
            <span className="hidden sm:inline">Feed</span>
          </button>

          <button
            type="button"
            onClick={() => setBuilderOpen((prev) => !prev)}
            title="Customize fish"
            className={`inline-flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium border transition cursor-pointer shrink-0 ${
              builderOpen
                ? 'bg-cyan-400/30 border-cyan-200/70 text-white'
                : 'bg-white/10 hover:bg-cyan-400/25 border-cyan-200/35 text-cyan-50'
            }`}
          >
            <Fish className="w-3 h-3 text-cyan-300" />
            <span>Style</span>
          </button>

          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="/fish 3"
            aria-label="Fish command"
            className="w-14 sm:w-24 px-1 sm:px-1.5 py-0.5 text-[11px] sm:text-xs font-mono bg-transparent text-cyan-50 placeholder:text-cyan-200/45 focus:outline-none min-w-0"
          />

          <button
            type="submit"
            className="px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-cyan-400/20 hover:bg-cyan-400/35 border border-cyan-200/40 text-cyan-50 transition cursor-pointer shrink-0"
          >
            Run
          </button>

          {statusMsg && (
            <span className="hidden lg:inline-block pr-1 text-[10px] text-cyan-200/75 whitespace-nowrap">
              {statusMsg}
            </span>
          )}
        </form>
      )}
    </>
  );
}