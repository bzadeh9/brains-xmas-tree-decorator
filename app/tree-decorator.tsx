"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  DECORATIONS,
  INITIAL_DECORATIONS,
  THEME_STORAGE_KEY,
  TREE_SPOTS,
  TREE_STORAGE_KEY,
  getDecoration,
  isDecorationId,
  type DecorationId,
  type DecorationsBySpot,
  type ThemePreference,
} from "./tree-data";

function readSavedDecorations(): DecorationsBySpot | null {
  const saved = window.localStorage.getItem(TREE_STORAGE_KEY);
  if (!saved) return null;

  const parsed: unknown = JSON.parse(saved);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return null;
  }

  const savedRecord = parsed as Record<string, unknown>;
  const decorations: DecorationsBySpot = {};
  for (const spot of TREE_SPOTS) {
    const decoration = savedRecord[spot.id];
    if (isDecorationId(decoration) && (spot.id !== "angel-top" || decoration === "angel")) {
      decorations[spot.id] = decoration;
    }
  }
  return decorations;
}

function getResolvedTheme(theme: ThemePreference, systemIsDark: boolean) {
  return theme === "system" ? (systemIsDark ? "dark" : "light") : theme;
}

function DecorationArt({
  decoration,
  x,
  y,
}: {
  decoration: DecorationId;
  x: number;
  y: number;
}) {
  if (decoration === "angel") {
    return (
      <g aria-hidden="true" className="angel-art">
        <circle cx={x} cy={y - 19} r="14" className="angel-halo" />
        <path
          d={`M${x - 3} ${y + 3} C${x - 30} ${y - 7} ${x - 29} ${y - 23} ${x - 9} ${y - 13} C${x - 5} ${y - 10} ${x - 3} ${y - 3} ${x - 3} ${y + 3}Z`}
          className="angel-wing"
        />
        <path
          d={`M${x + 3} ${y + 3} C${x + 30} ${y - 7} ${x + 29} ${y - 23} ${x + 9} ${y - 13} C${x + 5} ${y - 10} ${x + 3} ${y - 3} ${x + 3} ${y + 3}Z`}
          className="angel-wing"
        />
        <circle cx={x} cy={y - 8} r="8" className="angel-face" />
        <path
          d={`M${x} ${y - 1} L${x - 16} ${y + 22} Q${x} ${y + 30} ${x + 16} ${y + 22}Z`}
          className="angel-dress"
        />
        <path
          d={`M${x - 8} ${y + 9} Q${x} ${y + 13} ${x + 8} ${y + 9}`}
          className="angel-trim"
        />
        <circle cx={x} cy={y - 8} r="2" className="angel-face-light" />
      </g>
    );
  }

  if (decoration === "candy-cane") {
    return (
      <g aria-hidden="true" className="candy-art">
        <path
          d={`M${x - 5} ${y + 10} V${y - 4} A9 9 0 0 1 ${x + 13} ${y - 4} V${y + 1}`}
          className="candy-outline"
        />
        <path
          d={`M${x - 5} ${y + 10} V${y - 4} A9 9 0 0 1 ${x + 13} ${y - 4} V${y + 1}`}
          className="candy-stripe"
        />
        <path
          d={`M${x - 5} ${y + 8} V${y + 3} M${x - 5} ${y - 2} V${y - 7} M${x + 2} ${y - 10} L${x + 7} ${y - 7} M${x + 12} ${y - 5} V${y}`}
          className="candy-red"
        />
        <circle cx={x - 5} cy={y + 12} r="2.5" className="candy-hook" />
      </g>
    );
  }

  if (decoration === "tinsel") {
    return (
      <g aria-hidden="true" className="tinsel-art">
        <path
          d={`M${x - 16} ${y - 4} Q${x - 9} ${y - 14} ${x - 2} ${y - 4} T${x + 12} ${y - 4}`}
          className="tinsel-loop"
        />
        <path
          d={`M${x - 16} ${y + 5} Q${x - 9} ${y - 5} ${x - 2} ${y + 5} T${x + 12} ${y + 5}`}
          className="tinsel-loop tinsel-loop-second"
        />
        <circle cx={x - 12} cy={y - 8} r="2.2" className="tinsel-spark" />
        <circle cx={x + 11} cy={y + 10} r="2.2" className="tinsel-spark" />
        <circle cx={x + 2} cy={y - 12} r="1.8" className="tinsel-spark" />
      </g>
    );
  }

  const colour = getDecoration(decoration).colour;
  return (
    <g aria-hidden="true" className="bauble-art">
      <path d={`M${x} ${y - 17} v4`} className="bauble-hook" />
      <rect
        x={x - 4}
        y={y - 14}
        width="8"
        height="5"
        rx="1.5"
        className="bauble-cap"
      />
      <circle
        cx={x}
        cy={y}
        r="12"
        fill={colour}
        className="bauble-sphere"
      />
      <ellipse
        cx={x - 4}
        cy={y - 4}
        rx="2.4"
        ry="4"
        transform={`rotate(28 ${x - 4} ${y - 4})`}
        className="bauble-glint"
      />
      <circle cx={x + 4} cy={y + 5} r="1.6" className="bauble-shine" />
    </g>
  );
}

function TreeIllustration({
  decorations,
  selectedDecoration,
  onSpotClick,
}: {
  decorations: DecorationsBySpot;
  selectedDecoration: DecorationId;
  onSpotClick: (spotId: string) => void;
}) {
  return (
    <svg
      className="tree-illustration"
      viewBox="0 0 500 485"
      role="group"
      aria-label="Interactive Christmas tree with thirteen decoration spots"
    >
      <defs>
        <linearGradient id="treeGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#3a9a70" />
          <stop offset="100%" stopColor="#14553f" />
        </linearGradient>
        <linearGradient id="snowGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fffdf3" />
          <stop offset="100%" stopColor="#e9e2c7" />
        </linearGradient>
      </defs>
      <ellipse cx="250" cy="458" rx="151" ry="17" className="tree-shadow" />
      <path d="M228 401 H272 V458 H228 Z" className="tree-trunk" />
      <path
        d="M250 36 L204 161 H296 Z"
        fill="url(#treeGradient)"
        className="tree-branch"
      />
      <path
        d="M250 94 L166 249 H334 Z"
        fill="url(#treeGradient)"
        className="tree-branch"
      />
      <path
        d="M250 163 L119 367 H381 Z"
        fill="url(#treeGradient)"
        className="tree-branch"
      />
      <path
        d="M250 233 L72 438 H428 Z"
        fill="url(#treeGradient)"
        className="tree-branch"
      />
      <path
        d="M250 82 C226 142 267 180 234 224 C205 262 270 301 231 345 C212 366 226 394 250 412"
        className="tree-garland"
      />
      <path
        d="M250 82 C226 142 267 180 234 224 C205 262 270 301 231 345 C212 366 226 394 250 412"
        className="tree-garland-glow"
      />
      <circle cx="250" cy="95" r="3.5" className="garland-light" />
      <circle cx="239" cy="134" r="3" className="garland-light" />
      <circle cx="245" cy="178" r="3.5" className="garland-light" />
      <circle cx="235" cy="220" r="3" className="garland-light" />
      <circle cx="238" cy="267" r="3.5" className="garland-light" />
      <circle cx="242" cy="315" r="3" className="garland-light" />
      <circle cx="230" cy="362" r="3.5" className="garland-light" />
      <path
        d="M93 442 Q250 418 407 442 L392 456 Q250 474 108 456Z"
        fill="url(#snowGradient)"
        className="tree-snow"
      />

      {TREE_SPOTS.map((spot) => {
        const decoration = decorations[spot.id];
        const isAngelSpot = spot.id === "angel-top";
        const label = decoration
          ? `Remove ${getDecoration(decoration).name} from ${spot.label}`
          : `Add ${isAngelSpot ? "an angel topper" : getDecoration(selectedDecoration).name} at ${spot.label}`;

        return (
          <g
            key={spot.id}
            className={`tree-spot ${decoration ? "tree-spot-filled" : "tree-spot-empty"} ${isAngelSpot ? "tree-spot-topper" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={label}
            aria-pressed={Boolean(decoration)}
            onClick={() => onSpotClick(spot.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSpotClick(spot.id);
              }
            }}
          >
            {!decoration && (
              <>
                <circle cx={spot.x} cy={spot.y} r="17" className="empty-spot-ring" />
                <circle cx={spot.x} cy={spot.y} r="3" className="empty-spot-dot" />
              </>
            )}
            {decoration && (
              <DecorationArt
                decoration={decoration}
                x={spot.x}
                y={spot.y}
              />
            )}
            <title>{label}</title>
          </g>
        );
      })}
    </svg>
  );
}

export default function TreeDecorator() {
  const [decorations, setDecorations] = useState<DecorationsBySpot>({
    ...INITIAL_DECORATIONS,
  });
  const [selectedDecoration, setSelectedDecoration] =
    useState<DecorationId>("red-bauble");
  const [theme, setTheme] = useState<ThemePreference>("system");
  const [decorationsReady, setDecorationsReady] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const savedDecorations = readSavedDecorations();
      if (savedDecorations) setDecorations(savedDecorations);
    } catch {
      setNotice("Saved decorations could not be read. You can still decorate your tree.");
    } finally {
      setDecorationsReady(true);
    }

    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
        setTheme(savedTheme);
      }
    } catch {
      setNotice("Your display preference could not be read; the system setting is being used.");
    } finally {
      setThemeReady(true);
    }
  }, []);

  useEffect(() => {
    if (!decorationsReady) return;
    try {
      window.localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(decorations));
    } catch {
      setNotice("Your tree could not be saved in this browser. Your decorations will remain until you leave.");
    }
  }, [decorations, decorationsReady]);

  useEffect(() => {
    if (!themeReady) return;
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      document.documentElement.dataset.theme = getResolvedTheme(theme, systemTheme.matches);
    };

    applyTheme();
    if (theme === "system") systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [theme, themeReady]);

  useEffect(() => {
    if (!themeReady) return;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      setNotice("Your display preference could not be saved in this browser.");
    }
  }, [theme, themeReady]);

  const missingSpots = useMemo(
    () => TREE_SPOTS.filter((spot) => !decorations[spot.id]),
    [decorations],
  );
  const decoratedCount = TREE_SPOTS.length - missingSpots.length;
  const progress = Math.round((decoratedCount / TREE_SPOTS.length) * 100);

  function handleSpotClick(spotId: string) {
    const spot = TREE_SPOTS.find((treeSpot) => treeSpot.id === spotId);
    if (!spot) return;

    const currentDecoration = decorations[spotId];
    if (currentDecoration) {
      setDecorations((current) => {
        const next = { ...current };
        delete next[spotId];
        return next;
      });
      setNotice(`${getDecoration(currentDecoration).name} removed from ${spot.label}.`);
      return;
    }

    if (spot.id === "angel-top" && selectedDecoration !== "angel") {
      setNotice("The top spot is just for the angel. Choose Angel topper to place it there.");
      return;
    }
    if (spot.id !== "angel-top" && selectedDecoration === "angel") {
      setNotice("The angel belongs at the top of the tree. Choose another decoration for this spot.");
      return;
    }

    setDecorations((current) => ({ ...current, [spotId]: selectedDecoration }));
    setNotice(`${getDecoration(selectedDecoration).name} added to ${spot.label}.`);
  }

  function resetDemo() {
    setDecorations({ ...INITIAL_DECORATIONS });
    setSelectedDecoration("red-bauble");
    setNotice("Demo tree restored. Choose a decoration and fill the empty spots.");
  }

  const progressMessage =
    missingSpots.length === 0
      ? "Every spot is dressed. Your tree is ready to shine!"
      : `${missingSpots.length} ${missingSpots.length === 1 ? "spot is" : "spots are"} still waiting for a decoration.`;

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Brain's Christmas Tree home">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>Brain&apos;s Christmas Tree</span>
        </Link>
        <div className="topbar-actions">
          <label className="theme-control">
            <span className="theme-icon" aria-hidden="true">◐</span>
            <span className="visually-hidden">Colour theme</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemePreference)}
              aria-label="Colour theme"
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <button className="reset-button" type="button" onClick={resetDemo}>
            Reset demo
          </button>
        </div>
      </header>

      <section className="welcome">
        <div className="welcome-copy">
          <span className="eyebrow"><span aria-hidden="true">✦</span> A little festive fun</span>
          <h1>Let&apos;s decorate this tree together.</h1>
          <p>Pick a decoration, then tap an empty spot. Yaay Christmas!</p>
        </div>
        <div className="season-note" aria-label="Made for a little Christmas cheer">
          <span aria-hidden="true">✳</span>
          <span>Made for a little<br />Christmas cheer</span>
        </div>
      </section>

      <section className="workspace" aria-label="Christmas tree decorator">
        <div className="tree-card">
          <div className="tree-card-heading">
            <div>
              <span className="section-kicker">Your tree</span>
              <h2>Make it merry</h2>
            </div>
            <span className="spot-count">
              <span className="count-dot" aria-hidden="true" />
              {decoratedCount} of {TREE_SPOTS.length} spots
            </span>
          </div>
          <div className="tree-stage">
            <span className="stage-spark stage-spark-one" aria-hidden="true">✦</span>
            <span className="stage-spark stage-spark-two" aria-hidden="true">✧</span>
            <span className="stage-spark stage-spark-three" aria-hidden="true">✦</span>
            <TreeIllustration
              decorations={decorations}
              selectedDecoration={selectedDecoration}
              onSpotClick={handleSpotClick}
            />
            <p className="tree-hint">Choose any glowing spot to add or remove a decoration</p>
          </div>
        </div>

        <aside className="side-panel" aria-label="Decorations and progress">
          <section className="panel-card picker-card">
            <div className="panel-heading">
              <span className="section-kicker">The decoration box</span>
              <h2>Choose your sparkle</h2>
              <p>Then add it to an empty spot on the tree.</p>
            </div>
            <div className="decoration-grid" role="group" aria-label="Choose a decoration">
              {DECORATIONS.map((decoration) => (
                <button
                  type="button"
                  key={decoration.id}
                  className={`decoration-option ${selectedDecoration === decoration.id ? "is-selected" : ""}`}
                  aria-pressed={selectedDecoration === decoration.id}
                  onClick={() => {
                    setSelectedDecoration(decoration.id);
                    setNotice(`${decoration.name} selected. Choose an empty spot on the tree.`);
                  }}
                >
                  <span
                    className={`decoration-swatch swatch-${decoration.kind}`}
                    style={{ "--swatch-colour": decoration.colour } as React.CSSProperties}
                    aria-hidden="true"
                  >
                    {decoration.kind === "angel" ? "✦" : decoration.kind === "candy-cane" ? "⌒" : decoration.kind === "tinsel" ? "〰" : ""}
                  </span>
                  <span className="decoration-name">{decoration.name}</span>
                  {selectedDecoration === decoration.id && (
                    <span className="selected-check" aria-label="Selected">✓</span>
                  )}
                </button>
              ))}
            </div>
            <div className="selection-tip">
              <span aria-hidden="true">↗</span>
              <span>The angel is made for the very top!</span>
            </div>
          </section>

          <section className="panel-card progress-card" aria-live="polite">
            <div className="progress-heading">
              <div>
                <span className="section-kicker">The finishing touches</span>
                <h2>{missingSpots.length === 0 ? "You did it!" : "A few bare branches"}</h2>
              </div>
              <span className="progress-number">{progress}%</span>
            </div>
            <p className={`progress-message ${missingSpots.length === 0 ? "is-complete" : ""}`}>
              {missingSpots.length === 0 && <span aria-hidden="true">✦ </span>}
              {progressMessage}
            </p>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Tree decoration progress"
              aria-valuenow={decoratedCount}
              aria-valuemin={0}
              aria-valuemax={TREE_SPOTS.length}
              aria-valuetext={`${decoratedCount} of ${TREE_SPOTS.length} spots decorated`}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            {missingSpots.length > 0 ? (
              <div className="missing-spots">
                <span className="missing-title">Still to decorate</span>
                <ul>
                  {missingSpots.map((spot) => (
                    <li key={spot.id}>
                      <span className="missing-dot" aria-hidden="true" />
                      {spot.label}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="complete-note">
                <span aria-hidden="true">🎄</span>
                <span>All dressed up and ready for Christmas.</span>
              </div>
            )}
          </section>

          {notice && (
            <p className="visually-hidden" role="status" aria-live="polite">
              {notice}
            </p>
          )}
        </aside>
      </section>

      <footer className="page-footer">
        <span><span aria-hidden="true">♥</span> A happy little tree, made together.</span>
        <span>Your tree is saved on this device.</span>
      </footer>
    </main>
  );
}
