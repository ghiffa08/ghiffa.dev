import { useEffect } from 'react';
import { StackSticker } from '../../atoms/StackSticker';
import { CursorBadge } from '../../atoms/CursorBadge';
import { DraggableItem } from '../../atoms/DraggableItem';
import { smoothCosine, quadBezier, cursorConfigs } from '../../../utils/portfolioMath';

const tools = [
  { tech: 'VS Code', position: 'top-[40%] left-[9%] xl:top-[28%] xl:left-[18%]', tilt: '-rotate-12' },
  { tech: 'Figma', position: 'top-[40%] right-[9%] xl:top-[46%] xl:left-[7%] xl:right-auto', tilt: 'rotate-12' },
  { tech: 'Next.js', position: 'top-[78%] left-[12%]', tilt: '-rotate-6' },
  { tech: 'TypeScript', position: 'top-[78%] right-[16%] xl:top-[82%] xl:right-[46%]', tilt: 'rotate-6' },
  { tech: 'React', position: 'top-[3%] right-[22%] xl:top-[9%] xl:right-[30%]', tilt: 'rotate-12' },
];

export default function HeroWorkspace({ content, aiActive, setAiActive, isBuilderMode }) {
  // Smooth 60fps Organic Multiplayer Cursors with Figma Drag-Select Card Spawn Choreography
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const workspace = document.getElementById('hero-workspace-items');
      workspace.querySelectorAll('.draggable-item').forEach((item) => {
        item.style.opacity = '1';
        item.style.scale = '1';
        item.style.filter = 'none';
      });
      return;
    }

    let animId;
    const toolTimers = [];

    const workspace = document.getElementById('hero-workspace-items');
    const heroCanvasEl = document.getElementById('hero-canvas');
    const title = document.getElementById('hero-bbox');
    let cachedW = workspace.clientWidth;
    let cachedH = workspace.clientHeight;
    let isHeroInView = true;
    let initialized = false;
    let heroObserver;
    if (heroCanvasEl && typeof IntersectionObserver !== 'undefined') {
      heroObserver = new IntersectionObserver(([entry]) => {
        const wasInView = isHeroInView;
        isHeroInView = entry.isIntersecting;
        if (!isHeroInView) cancelAnimationFrame(animId);
        if (!wasInView && isHeroInView && initialized) {
          animId = requestAnimationFrame(animateCursors);
        }
      }, { rootMargin: '100px' });
      heroObserver.observe(heroCanvasEl);
    }

    let agents = [];
    let obstacles = [];

    // Measure only after layout changes. Cursor positions use workspace coordinates.
    function measureObstacles() {
      if (cachedW !== workspace.clientWidth || cachedH !== workspace.clientHeight) {
        // Restore the responsive positions after a rotation or viewport resize.
        workspace.querySelectorAll('.draggable-item').forEach(item => item.style.removeProperty('transform'));
      }
      cachedW = workspace.clientWidth;
      cachedH = workspace.clientHeight;
      const origin = workspace.getBoundingClientRect();
      const elements = workspace.querySelectorAll('.draggable-item');
      obstacles = Array.from(elements, item => {
        const rect = item.getBoundingClientRect();
        return {
          left: rect.left - origin.left - 5,
          top: rect.top - origin.top - 5,
          right: rect.right - origin.left + 5,
          bottom: rect.bottom - origin.top + 5,
          id: item.id
        };
      }).filter(rect => rect.right - rect.left > 10);
      const centerY = cachedH * (cachedW < 640 ? 0.47 : 0.45);
      obstacles.push({
        left: (cachedW - title.offsetWidth) / 2,
        right: (cachedW + title.offsetWidth) / 2,
        top: centerY - title.offsetHeight / 2 - 12,
        bottom: centerY + title.offsetHeight / 2 + 12
      });
    }

    const layoutObserver = new ResizeObserver(measureObstacles);
    layoutObserver.observe(workspace);
    layoutObserver.observe(title);
    workspace.querySelectorAll('.draggable-item').forEach(item => layoutObserver.observe(item));
    workspace.addEventListener('pointerup', measureObstacles);
    const settleTimer = setTimeout(measureObstacles, 500);


    function initAgents() {
      const now = performance.now();
      const pRect = workspace.getBoundingClientRect();

      // Staggered reveal for floating tool icons (VS Code, Figma, Next.js, TypeScript, React)
      const toolIcons = document.querySelectorAll('[data-hero-tool-icon="true"]');
      toolIcons.forEach((iconEl, i) => {
        if (isBuilderMode) {
          iconEl.style.opacity = '1';
          iconEl.style.scale = '1';
          return;
        }
        iconEl.style.transition = 'none';
        iconEl.style.opacity = '0';
        iconEl.style.scale = '0.84';
        const timer = setTimeout(() => {
          iconEl.style.transition = 'opacity 460ms cubic-bezier(0.22, 1, 0.36, 1), scale 520ms cubic-bezier(0.34, 1.56, 0.64, 1)';
          iconEl.style.opacity = '1';
          iconEl.style.scale = '1';
        }, 320 + i * 110);
        toolTimers.push(timer);
      });

      agents = cursorConfigs
        .map((cfg, idx) => {
          const el = document.getElementById(cfg.id);
          const cont = document.getElementById(cfg.containerId);
          if (!el || !cont) return null;

          const cardEl = cfg.targetCardId ? document.getElementById(cfg.targetCardId) : null;

          // If either cursor or target card is hidden by responsive CSS, skip agent and ensure card is ready
          if (window.getComputedStyle(el).display === 'none' || (cardEl && !cardEl.offsetWidth)) {
            el.style.visibility = 'hidden';
            if (cardEl) {
              cardEl.style.opacity = '1';
              cardEl.style.scale = '1';
              cardEl.style.filter = 'blur(0px)';
            }
            return null;
          }

          const selectEl = cfg.targetCardId ? document.getElementById(`select-${cfg.targetCardId}`) : null;
          const dimEl = cfg.targetCardId ? document.getElementById(`dim-${cfg.targetCardId}`) : null;

          const startWp = cfg.waypoints[0];
          const nextWp = cfg.waypoints[1];
          const midX = (startWp.x + nextWp.x) / 2 + (Math.random() - 0.5) * 0.04;
          const midY = (startWp.y + nextWp.y) / 2 + (Math.random() - 0.5) * 0.04;

          const cardW = cardEl ? cardEl.offsetWidth : 0;
          const cardH = cardEl ? cardEl.offsetHeight : 0;
          const hasVisibleCard = !isBuilderMode && cardEl && cardW > 4 && cardH > 4;

          let cardLeft = 0;
          let cardTop = 0;
          let approachFromPx = startWp.x * cachedW;
          let approachFromPy = startWp.y * cachedH;

          if (hasVisibleCard) {
            const cRect = cardEl.getBoundingClientRect();
            const centerX = (cRect.left - pRect.left) + cRect.width / 2;
            const centerY = (cRect.top - pRect.top) + cRect.height / 2;
            cardLeft = centerX - cardW / 2;
            cardTop = centerY - cardH / 2;

            approachFromPx = Math.max(12, Math.min(cachedW - 90, cardLeft - 48 + (idx % 2 === 0 ? -16 : 24)));
            approachFromPy = Math.max(12, Math.min(cachedH - 40, cardTop - 38));

            // Prepare card in hidden pre-select state
            cardEl.style.transition = 'none';
            cardEl.style.opacity = '0';
            cardEl.style.scale = '0.92';
            cardEl.style.filter = 'blur(4px)';
            requestAnimationFrame(() => {
              if (cardEl) {
                cardEl.style.transition =
                  'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), scale 460ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 420ms ease-out';
              }
            });

            if (selectEl) {
              selectEl.style.opacity = '0';
              selectEl.style.transform = `translate3d(${cardLeft.toFixed(1)}px, ${cardTop.toFixed(1)}px, 0)`;
              selectEl.style.width = '0px';
              selectEl.style.height = '0px';
            }

            // Ensure active cursor is positioned and visible
            el.dataset.selecting = 'true';
            el.style.opacity = '0';
            el.style.transform = `translate3d(${approachFromPx.toFixed(2)}px, ${approachFromPy.toFixed(2)}px, 0)`;
          } else if (cardEl) {
            cardEl.style.opacity = '1';
            cardEl.style.scale = '1';
            cardEl.style.filter = 'blur(0px)';
          }

          return {
            id: cfg.id,
            labelWidth: Math.max(108, el.offsetWidth + 10),
            color: cfg.color || '#FF5500',
            el,
            container: cont,
            cardEl,
            selectEl,
            dimEl,
            hasVisibleCard,
            cardLeft,
            cardTop,
            cardW,
            cardH,
            approachFromPx,
            approachFromPy,
            approachDuration: 360,
            selectDuration: 600,
            holdDuration: 380,
            cardRevealed: false,
            waypoints: cfg.waypoints,
            wpIndex: 1,
            fromX: startWp.x,
            fromY: startWp.y,
            toX: nextWp.x,
            toY: nextWp.y,
            ctrlX: midX,
            ctrlY: midY,
            currX: startWp.x,
            currY: startWp.y,
            state: hasVisibleCard ? 'approaching' : 'moving',
            stateStartTime: now + (cfg.spawnDelay ?? idx * 110),
            moveDuration: 1300 + Math.random() * 400,
            pauseDuration: 1400 + Math.random() * 1000,
            seed: idx * 1.7 + Math.random() * 5
          };
        })
        .filter(Boolean);
    }

    function animateCursors(now) {
      const w = cachedW;
      const h = cachedH;
      const isMobile = w < 640;
      const maxX = isMobile ? Math.max(0, w - 120) : Math.max(0, w - 160);
      const minX = 8;
      const maxY = Math.max(0, h - 35);
      const minY = 8;

      const clampX = (x) => Math.max(minX, Math.min(maxX, x * w));
      const clampY = (y) => Math.max(minY, Math.min(maxY, y * h));

      const labels = [];
      function placeCursor(agent, x, y) {
        const right = x + agent.labelWidth;
        const bottom = y + 40;
        const overlaps = rect => x < rect.right && right > rect.left && y < rect.bottom && bottom > rect.top;
        const blocked = right > w || bottom > h || labels.some(overlaps) ||
          obstacles.some(rect => overlaps(rect) && (agent.cardRevealed || rect.id !== agent.cardEl?.id));
        if (!blocked) labels.push({ left: x, top: y, right, bottom });
        if (blocked !== agent.blocked) {
          agent.el.style.visibility = blocked ? 'hidden' : 'visible';
          agent.blocked = blocked;
        }
        agent.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }

      agents.forEach((agent) => {
        if (now < agent.stateStartTime) {
          if (agent.state === 'approaching') {
            agent.el.style.transform = `translate3d(${agent.approachFromPx.toFixed(2)}px, ${agent.approachFromPy.toFixed(2)}px, 0)`;
          } else {
            const px = clampX(agent.currX);
            const py = clampY(agent.currY);
            placeCursor(agent, px, py);
          }
          return;
        }

        const elapsed = now - agent.stateStartTime;

        // PHASE 1: Cursor approaches top-left corner of its assigned social card/badge
        if (agent.state === 'approaching') {
          const rawT = Math.min(1, elapsed / agent.approachDuration);
          const easedT = smoothCosine(rawT);
          const px = agent.approachFromPx + (agent.cardLeft - agent.approachFromPx) * easedT;
          const py = agent.approachFromPy + (agent.cardTop - agent.approachFromPy) * easedT;

          agent.el.style.opacity = Math.min(1, rawT * 2.2).toFixed(2);
          placeCursor(agent, px, py);

          if (rawT >= 1) {
            agent.state = 'dragging_select';
            agent.stateStartTime = now;
            if (agent.selectEl) {
              agent.selectEl.style.opacity = '1';
              agent.selectEl.style.backgroundColor = `${agent.color}18`;
              agent.selectEl.style.transform = `translate3d(${agent.cardLeft.toFixed(1)}px, ${agent.cardTop.toFixed(1)}px, 0)`;
              agent.selectEl.style.width = '4px';
              agent.selectEl.style.height = '4px';
            }
          }
          return;
        }

        // PHASE 2: Cursor drag-selects Figma marquee box across the card & spawns the badge
        if (agent.state === 'dragging_select') {
          const rawT = Math.min(1, elapsed / agent.selectDuration);
          const easedT = smoothCosine(rawT);
          const currW = Math.max(6, agent.cardW * easedT);
          const currH = Math.max(6, agent.cardH * easedT);

          const px = Math.min(w - 24, agent.cardLeft + currW);
          const py = Math.min(h - 18, agent.cardTop + currH);
          agent.el.style.opacity = '1';
          placeCursor(agent, px, py);

          if (agent.selectEl) {
            agent.selectEl.style.width = `${currW.toFixed(1)}px`;
            agent.selectEl.style.height = `${currH.toFixed(1)}px`;
          }
          if (agent.dimEl) {
            agent.dimEl.textContent = `${Math.round(currW)} × ${Math.round(currH)}`;
          }

          if (easedT >= 0.54 && !agent.cardRevealed) {
            agent.cardRevealed = true;
            if (agent.cardEl) {
              agent.cardEl.style.opacity = '1';
              agent.cardEl.style.scale = '1';
              agent.cardEl.style.filter = 'blur(0px)';
            }
            if (agent.selectEl) {
              agent.selectEl.style.backgroundColor = `${agent.color}08`;
            }
          }

          if (rawT >= 1) {
            agent.state = 'holding_select';
            agent.stateStartTime = now;
            if (agent.cardEl && !agent.cardRevealed) {
              agent.cardRevealed = true;
              agent.cardEl.style.opacity = '1';
              agent.cardEl.style.scale = '1';
              agent.cardEl.style.filter = 'blur(0px)';
            }
          }
          return;
        }

        // PHASE 3: Brief Figma selection frame hold, then release & glide into workspace roaming
        if (agent.state === 'holding_select') {
          const rawT = Math.min(1, elapsed / agent.holdDuration);
          const fidgetT = elapsed * 0.004 + agent.seed;
          const px = Math.min(w - 24, agent.cardLeft + agent.cardW + Math.sin(fidgetT) * 1.5);
          const py = Math.min(h - 18, agent.cardTop + agent.cardH + Math.cos(fidgetT) * 1.5);
          placeCursor(agent, px, py);

          if (agent.selectEl) {
            const fadeT = Math.max(0, (rawT - 0.35) / 0.65);
            agent.selectEl.style.opacity = (1 - smoothCosine(fadeT)).toFixed(2);
          }

          if (isMobile && agent.id !== 'cursor-director' && rawT > 0.5) {
            const cursorFade = 1 - (rawT - 0.5) / 0.5;
            agent.el.style.opacity = Math.max(0, cursorFade).toFixed(2);
          }

          if (rawT >= 1) {
            if (agent.selectEl) {
              agent.selectEl.style.opacity = '0';
            }
            if (isMobile && agent.id !== 'cursor-director') {
              agent.el.style.display = '';
              agent.el.style.opacity = '';
            } else {
              agent.el.style.opacity = '1';
            }

            delete agent.el.dataset.selecting;
            const endNormX = Math.max(0.04, Math.min(0.94, (agent.cardLeft + agent.cardW) / Math.max(1, w)));
            const endNormY = Math.max(0.08, Math.min(0.92, (agent.cardTop + agent.cardH) / Math.max(1, h)));
            const targetWp = agent.waypoints[0];

            agent.fromX = endNormX;
            agent.fromY = endNormY;
            agent.toX = targetWp.x;
            agent.toY = targetWp.y;
            agent.currX = endNormX;
            agent.currY = endNormY;
            agent.ctrlX = (endNormX + targetWp.x) / 2 + (Math.random() - 0.5) * 0.06;
            agent.ctrlY = (endNormY + targetWp.y) / 2 + (Math.random() - 0.5) * 0.06;
            agent.wpIndex = 0;
            agent.state = 'moving';
            agent.stateStartTime = now;
            agent.moveDuration = 1250 + Math.random() * 400;
          }
          return;
        }

        // PHASE 4: Continuous organic multiplayer roaming
        if (agent.state === 'moving') {
          const rawT = Math.min(1, elapsed / agent.moveDuration);
          const easedT = smoothCosine(rawT);

          agent.currX = quadBezier(easedT, agent.fromX, agent.ctrlX, agent.toX);
          agent.currY = quadBezier(easedT, agent.fromY, agent.ctrlY, agent.toY);

          if (rawT >= 1) {
            agent.state = 'pausing';
            agent.stateStartTime = now;
            agent.currX = agent.toX;
            agent.currY = agent.toY;
          }
        } else {
          // Micro-organic breathing fidget while reading canvas
          const fidgetT = (now - agent.stateStartTime) * 0.002 + agent.seed;
          const jitterX = Math.sin(fidgetT * 1.4) * 0.0018 + Math.cos(fidgetT * 0.7) * 0.0012;
          const jitterY = Math.cos(fidgetT * 1.1) * 0.0018 + Math.sin(fidgetT * 0.9) * 0.0012;

          agent.currX = agent.toX + jitterX;
          agent.currY = agent.toY + jitterY;

          if (elapsed >= agent.pauseDuration) {
            agent.state = 'moving';
            agent.stateStartTime = now;
            agent.fromX = agent.toX;
            agent.fromY = agent.toY;

            agent.wpIndex = (agent.wpIndex + 1) % agent.waypoints.length;
            const targetWp = agent.waypoints[agent.wpIndex];

            // Introduce slight randomized jitter to waypoints
            const jitterTargetX = targetWp.x + (Math.random() - 0.5) * 0.035;
            const jitterTargetY = targetWp.y + (Math.random() - 0.5) * 0.035;

            if (isMobile) {
              agent.toX = Math.max(0.06, Math.min(0.68, jitterTargetX));
              agent.toY = Math.max(0.10, Math.min(0.88, jitterTargetY));
            } else {
              agent.toX = Math.max(0.04, Math.min(0.96, jitterTargetX));
              agent.toY = Math.max(0.12, Math.min(0.92, jitterTargetY));
            }

            const directMidX = (agent.fromX + agent.toX) / 2;
            const directMidY = (agent.fromY + agent.toY) / 2;
            const perpX = -(agent.toY - agent.fromY);
            const perpY = agent.toX - agent.fromX;
            const curveFactor = (Math.random() - 0.5) * 0.35;

            agent.ctrlX = directMidX + perpX * curveFactor;
            agent.ctrlY = directMidY + perpY * curveFactor;

            agent.moveDuration = 1200 + Math.random() * 500;
            agent.pauseDuration = 1200 + Math.random() * 1100;
          }
        }

        const finalX = clampX(agent.currX);
        const finalY = clampY(agent.currY);

        placeCursor(agent, finalX, finalY);
      });

      if (isHeroInView) {
        animId = requestAnimationFrame(animateCursors);
      }
    }

    const startTimer = setTimeout(() => {
      initAgents();
      initialized = true;
      if (isHeroInView) {
        animId = requestAnimationFrame(animateCursors);
      }
    }, 80);

    return () => {
      clearTimeout(startTimer);
      toolTimers.forEach(clearTimeout);
      cancelAnimationFrame(animId);
      clearTimeout(settleTimer);
      layoutObserver.disconnect();
      workspace.removeEventListener('pointerup', measureObstacles);
      if (heroObserver) heroObserver.disconnect();
    };
  }, [isBuilderMode]);

  return (
    <>
      {/* Figma Live Selection Marquee Overlays (Driven at 60fps by each collaborative cursor) */}
      {cursorConfigs.map((cfg) => (
        <div
          key={`select-${cfg.id}`}
          id={`select-${cfg.targetCardId}`}
          className="pointer-events-none absolute top-0 left-0 z-35 opacity-0 rounded-[4px]"
          style={{
            border: `1.5px solid ${cfg.color}`,
            backgroundColor: `${cfg.color}14`,
            willChange: 'transform, width, height, opacity'
          }}
        >
          <span
            className="absolute -top-1 -left-1 w-2 h-2 bg-white border-[1.5px]"
            style={{ borderColor: cfg.color }}
          />
          <span
            className="absolute -top-1 -right-1 w-2 h-2 bg-white border-[1.5px]"
            style={{ borderColor: cfg.color }}
          />
          <span
            className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border-[1.5px]"
            style={{ borderColor: cfg.color }}
          />
          <span
            className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border-[1.5px]"
            style={{ borderColor: cfg.color }}
          />
          <div
            id={`dim-${cfg.targetCardId}`}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 px-1.5 py-[1px] rounded-[3px] text-[9px] font-mono font-semibold text-white whitespace-nowrap shadow-xs leading-tight"
            style={{ backgroundColor: cfg.color }}
          >
            0 × 0
          </div>
        </div>
      ))}

      {/* Top Center: AI Mode Toggle Pill */}
      <DraggableItem
        id="hero-card-ai"
        data-builder-field="ai_mode_label"
        data-builder-label="AI Mode Toggle"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="absolute top-3 left-4 sm:top-[5%] sm:left-1/2 sm:-translate-x-1/2 xl:top-[16%] z-30 bg-white rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 soft-card-shadow border border-gray-100/90 flex items-center gap-2.5 sm:gap-3 select-none"
      >
        <span className={`text-[11px] sm:text-[12px] font-medium transition-colors duration-300 ${aiActive ? 'text-[#FF5500] font-semibold' : 'text-gray-800'}`}>
          {content.ai_mode_label || 'AI Mode'}
        </span>
        <button
          onClick={() => setAiActive(!aiActive)}
          aria-label="AI Mode"
          className={`w-9 sm:w-11 h-5 sm:h-6 rounded-full p-0.5 transition-colors duration-300 flex items-center cursor-pointer shadow-inner ${aiActive ? 'bg-[#FF5500]' : 'bg-gray-300'
            }`}
        >
          <span
            className={`w-4 sm:w-5 h-4 sm:h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${aiActive ? 'translate-x-4 sm:translate-x-5' : 'translate-x-0'
              }`}
          />
        </button>
      </DraggableItem>

      {/* 3. LIVE ROAMING MULTIPLAYER CURSOR (Collaboratively spawns cards then roams) */}

      {/* Ghiffa (Tech Lead - Green) -> Hermes Agent */}
      <div id="cursor-director" className="live-cursor block">
        <svg className="w-3.5 h-3.5 text-[#10B981] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#10B981" humanLabel="Ghiffa (Tech Lead)" aiModel="Hermes Agent" aiActive={aiActive} />
      </div>

      {/* CI/CD Bot (Emerald) -> OpenAI o3-mini */}
      <div id="cursor-dev-cyan" className="live-cursor hidden sm:block">
        <svg className="w-3.5 h-3.5 text-[#10B981] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#10B981" humanLabel="CI/CD Passing ✓" aiModel="o3-mini" aiActive={aiActive} />
      </div>

      {/* UI / Motion Designer -> DeepSeek-R1 (Charcoal) */}
      <div id="cursor-ui" className="live-cursor hidden sm:block">
        <svg className="w-3.5 h-3.5 text-[#18181B] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#18181B" humanLabel="UI & Motion" aiModel="DeepSeek-R1" aiActive={aiActive} />
      </div>

      {/* Design QA (Pink) -> Gemini 2.5 Flash */}
      <div id="cursor-ux" className="live-cursor hidden sm:block">
        <svg className="w-3.5 h-3.5 text-[#EC4899] -ml-2 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#EC4899" humanLabel="Design QA" aiModel="Gemini 2.5 Flash" aiActive={aiActive} />
      </div>

      {/* Project Manager Luffy -> GPT-4o (Emerald) */}
      <div id="cursor-pm" className="live-cursor hidden xl:block">
        <svg className="w-3.5 h-3.5 text-[#059669] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#059669" humanLabel="Project Manager" aiModel="GPT-4o" aiActive={aiActive} />
      </div>

      {/* Client PT Raksa (Orange) -> Claude 3.7 Sonnet */}
      <div id="cursor-client" className="live-cursor hidden md:block">
        <svg className="w-3.5 h-3.5 text-[#F97316] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#F97316" humanLabel="Client Review" aiModel="Claude 3.7 Sonnet" aiActive={aiActive} />
      </div>

      {/* Code Reviewer (Amber) -> Grok 3 */}
      <div id="cursor-dev-yellow" className="live-cursor hidden sm:block">
        <svg className="w-3.5 h-3.5 text-[#F59E0B] -ml-1.5 mb-0.5 drop-shadow-xs" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1 1L6.5 14.5L8.8 8.8L14.5 6.5L1 1Z" />
        </svg>
        <CursorBadge color="#F59E0B" isYellow={true} humanLabel="Code Reviewer" aiModel="Grok 3" aiActive={aiActive} />
      </div>

      {/* 4. FLOATING TOOL ICONS (Desktop / Tablet interactive elements) */}

      {tools.map(({ tech, position, tilt }) => (
        <DraggableItem
          key={tech}
          data-hero-tool-icon="true"
          style={!isBuilderMode ? { opacity: 0, scale: '0.84' } : undefined}
          className={`hidden sm:flex absolute z-20 size-10 md:size-12 xl:size-14 ${position}`}
          title={tech}
        >
          <StackSticker tech={tech} className={`size-full ${tilt}`} />
        </DraggableItem>
      ))}

      {/* 5. FLOATING SOCIAL CARDS & BUBBLES (Collaboratively drawn by Figma cursors) */}

      {/* Top-Left: Email hello@ghiffa.dev */}
      <DraggableItem
        id="hero-card-email"
        data-builder-field="email_url"
        data-builder-label="Email Bubble"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="flex absolute top-[12%] sm:top-[14%] lg:top-[13%] xl:top-[12%] left-[4%] z-30 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl rounded-bl-xs sm:rounded-bl-sm px-2.5 sm:px-4 py-1.5 sm:py-2.5 comment-shadow border border-gray-100 items-start hover:border-gray-200 transition-colors group"
      >
        <a
          href={content.email_url || 'mailto:hello@ghiffa.dev'}
          onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
          className="flex items-start gap-2 sm:gap-3 w-full cursor-pointer no-underline"
          aria-label={`Send email to ${content.email_value || 'hello@ghiffa.dev'}`}
        >
          <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full bg-[#EA4335] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
              <span className="font-semibold text-gray-900">Email</span>
              <span className="text-gray-500 font-mono text-[9px] sm:text-[10px] hidden min-[360px]:inline">just now</span>
            </div>
            <div className="text-[10px] sm:text-[12px] text-gray-800 mt-0.5 leading-snug block group-hover:text-black transition-colors whitespace-nowrap">
              <span className="hidden md:inline">{content.email_label || 'Drop a message at'} </span>
              <span className="font-semibold text-gray-900 underline decoration-gray-300 underline-offset-2">{content.email_value || 'hello@ghiffa.dev'}</span>
            </div>
          </div>
        </a>
      </DraggableItem>

      {/* Bottom-Left: LinkedIn Haikal Jibran */}
      <DraggableItem
        id="hero-card-linkedin"
        data-builder-field="linkedin_url"
        data-builder-label="LinkedIn Bubble"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="flex absolute top-[61%] sm:top-[65%] left-[4%] z-30 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl rounded-bl-xs sm:rounded-bl-sm px-2.5 sm:px-4 py-1.5 sm:py-2.5 comment-shadow border border-gray-100 items-start hover:border-gray-200 transition-colors group"
      >
        <a
          href={content.linkedin_url || 'https://www.linkedin.com/in/haikal-jibran-al-ghiffarry/'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
          className="flex items-start gap-2 sm:gap-3 w-full cursor-pointer no-underline"
          aria-label={`LinkedIn profile ${content.linkedin_value || 'Haikal Jibran'}`}
        >
          <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
              <span className="font-semibold text-gray-900">LinkedIn</span>
              <span className="text-gray-500 font-mono text-[9px] sm:text-[10px] hidden min-[360px]:inline">just now</span>
            </div>
            <div className="text-[10px] sm:text-[12px] text-gray-800 mt-0.5 leading-snug block group-hover:text-black transition-colors whitespace-nowrap">
              <span className="hidden md:inline">{content.linkedin_label || 'Connect on LinkedIn'} </span>
              <span className="font-semibold text-gray-900 underline decoration-gray-300 underline-offset-2">{content.linkedin_value || 'Haikal Jibran'}</span>
            </div>
          </div>
        </a>
      </DraggableItem>

      {/* Top-Right: GitHub Contributions Heatmap Card (Desktop Only) */}
      <DraggableItem
        id="hero-card-github-heatmap"
        data-builder-field="github_url"
        data-builder-label="GitHub Heatmap Card"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="hidden xl:block absolute top-[5%] right-[3%] z-10 w-[275px] bg-white p-3.5 rounded-2xl border border-gray-200/90 soft-card-shadow -rotate-[3deg] text-gray-900 group"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#18181B] text-white flex items-center justify-center shrink-0 shadow-xs">
              <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </div>
            <div>
              <a
                href={content.github_url || 'https://github.com/ghiffa08'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
                className="text-[12px] font-bold text-gray-900 tracking-tight hover:underline flex items-center gap-1 leading-none"
              >
                {content.github_value || 'ghiffa08'}
              </a>
              <span className="text-[9px] text-gray-400 font-mono">github.com</span>
            </div>
          </div>
        </div>

        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-[18px] font-bold tracking-tight text-gray-950 font-mono">{content.github_contributions || '4,622+'}</span>
          <span className="text-[10px] text-gray-500 font-medium">contributions in 2026</span>
        </div>

        <div className="mt-2 pt-2 border-t border-gray-100 overflow-hidden rounded-lg bg-gray-50/70 p-2">
          <img
            src="/github-contributions.svg"
            alt="ghiffa08 GitHub Contributions Heatmap"
            className="w-full h-auto select-none pointer-events-none"
            loading="eager"
            onError={(e) => {
              e.target.src = `https://ghchart.rshah.org/22c55e/${content.github_value || 'ghiffa08'}`;
            }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between text-[8px] font-mono text-gray-400 px-0.5">
          <span className="flex items-center gap-1 text-gray-600 font-medium">
            <span className="text-emerald-600 font-bold">100%</span> Verified commits
          </span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#EEEEEE]" />
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#6fffab]" />
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#55f891]" />
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#22c55e]" />
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#1b9e4b]" />
            <span>More</span>
          </div>
        </div>
      </DraggableItem>

      {/* Mid-Right: Instagram @haikaljibraan */}
      <DraggableItem
        id="hero-card-instagram"
        data-builder-field="instagram_url"
        data-builder-label="Instagram Bubble"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="flex absolute top-[22%] sm:top-[14%] lg:top-[13%] xl:top-[42%] right-[4%] xl:right-[3%] z-30 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl rounded-bl-xs sm:rounded-bl-sm px-2.5 sm:px-4 py-1.5 sm:py-2.5 comment-shadow border border-gray-100 items-start hover:border-gray-200 transition-colors group"
      >
        <a
          href={content.instagram_url || 'https://instagram.com/haikaljibraan'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
          className="flex items-start gap-2 sm:gap-3 w-full cursor-pointer no-underline"
          aria-label={`Instagram profile ${content.instagram_value || '@haikaljibraan'}`}
        >
          <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#C13584] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
              <span className="font-semibold text-gray-900">Instagram</span>
              <span className="text-gray-500 font-mono text-[9px] sm:text-[10px] hidden min-[360px]:inline">just now</span>
            </div>
            <div className="text-[10px] sm:text-[12px] text-gray-800 mt-0.5 leading-snug block group-hover:text-black transition-colors whitespace-nowrap">
              <span className="hidden md:inline">{content.instagram_label || 'Connect on Instagram'} </span>
              <span className="font-semibold text-gray-900 underline decoration-gray-300 underline-offset-2">{content.instagram_value || '@haikaljibraan'}</span>
            </div>
          </div>
        </a>
      </DraggableItem>

      {/* Bottom-Right: Web skillstreak.id */}
      <DraggableItem
        id="hero-card-skillstreak"
        data-builder-field="skillstreak_url"
        data-builder-label="Skillstreak Bubble"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="flex absolute top-[72%] sm:top-[65%] right-[4%] z-30 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl rounded-bl-xs sm:rounded-bl-sm px-2.5 sm:px-4 py-1.5 sm:py-2.5 comment-shadow border border-gray-100 items-start hover:border-gray-200 transition-colors group"
      >
        <a
          href={content.skillstreak_url || 'https://skillstreak.id'}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
          className="flex items-start gap-2 sm:gap-3 w-full cursor-pointer no-underline"
          aria-label={`Visit ${content.skillstreak_value || 'skillstreak.id'}`}
        >
          <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-[#FF4500] via-[#FF5500] to-[#FFA116] flex items-center justify-center shrink-0 mt-0.5 shadow-xs shadow-orange-500/20">
            <img
              src="/skillstreak-white.svg"
              alt="Skillstreak"
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 object-contain select-none pointer-events-none"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
              <span className="font-semibold text-gray-900">Skillstreak</span>
              <span className="text-gray-500 font-mono text-[9px] sm:text-[10px] hidden min-[360px]:inline">just now</span>
            </div>
            <div className="text-[10px] sm:text-[12px] text-gray-800 mt-0.5 leading-snug block group-hover:text-black transition-colors whitespace-nowrap">
              <span className="hidden md:inline">{content.skillstreak_label || 'Gamified platform'} </span>
              <span className="font-semibold text-[#FF5500] underline decoration-orange-300 underline-offset-2">{content.skillstreak_value || 'skillstreak.id'}</span>
            </div>
          </div>
        </a>
      </DraggableItem>

      {/* Bottom-Center: GitHub ghiffa08 */}
      <DraggableItem
        id="hero-card-github-bubble"
        data-builder-field="github_value"
        data-builder-label="GitHub Bubble"
        style={!isBuilderMode ? { opacity: 0, scale: '0.92', filter: 'blur(4px)' } : undefined}
        className="flex absolute top-[83%] sm:top-[77%] xl:top-[68%] left-1/2 -translate-x-1/2 z-30 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl rounded-bl-xs sm:rounded-bl-sm px-3 sm:px-4 py-1.5 sm:py-2.5 comment-shadow border border-gray-100 items-center sm:items-start gap-2 sm:gap-3 hover:border-gray-200 transition-colors group"
      >
        <div className="w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full bg-[#18181B] text-white flex items-center justify-center shrink-0 shadow-xs">
          <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px]">
            <span className="font-semibold text-gray-900">GitHub</span>
            <span className="text-gray-500 font-mono text-[9px] sm:text-[10px] hidden min-[360px]:inline">just now</span>
          </div>
          <a
            href={content.github_url || 'https://github.com/ghiffa08'}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => { if (isBuilderMode) e.preventDefault(); }}
            className="text-[10px] sm:text-[12px] text-gray-800 mt-0.5 leading-snug block hover:text-black transition-colors whitespace-nowrap"
          >
            <span className="hidden md:inline">{content.github_label || 'Repositories at'} </span>
            <span className="font-semibold text-gray-900 underline decoration-gray-300 underline-offset-2">{content.github_value || 'ghiffa08'}</span>
          </a>
        </div>
      </DraggableItem>
    </>
  );
}
