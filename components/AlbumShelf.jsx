"use client";

import { useEffect } from "react";
import { WEEKND_RELEASES } from "../data/weekndCatalog";
import { initAlbumShelf } from "../lib/albumShelfRuntime";

export default function AlbumShelf() {
  useEffect(() => initAlbumShelf(WEEKND_RELEASES), []);

  return (
    <>
      <div className="probe" aria-hidden="true" />

      <header className="topbar">
        <div className="logo" aria-label="The Weeknd album shelf">
          <div className="han">THE WEEKND</div>
          <div className="roman">XO ALBUM SHELF</div>
        </div>
        <button className="theme-toggle lbl" type="button" aria-pressed="false" aria-label="Switch to dark mode">
          <span data-theme-label="light">Light</span>
          <span data-theme-label="dark">Dark</span>
        </button>
      </header>

      <nav className="tabs" aria-label="Release types">
        <span className="tab-indicator" aria-hidden="true" />
        <button className="tab lbl" type="button" data-decade="mixtape" aria-selected="true">Mixtapes</button>
        <button className="tab lbl" type="button" data-decade="album" aria-selected="false">Albums</button>
        <button className="tab lbl" type="button" data-decade="ep" aria-selected="false">EP</button>
        <button className="tab lbl" type="button" data-decade="compilation" aria-selected="false">Compilations</button>
        <button className="tab lbl" type="button" data-decade="live" aria-selected="false">Live</button>
      </nav>

      <section className="shelf" aria-label="Album shelf">
        <div className="stage" />
      </section>

      <div className="caption" aria-live="polite">
        <div id="caption-title" className="mask cap-title" />
        <div id="caption-sub" className="mask cap-sub lbl" />
        <div id="caption-year" className="mask cap-year" />
        <div id="track-list" className="track-list lbl" aria-label="Songs on selected album" />
        <div id="now-playing" className="now-playing lbl" aria-live="polite" />
      </div>

      <button className="arrow prev" type="button" aria-label="Previous album">
        <svg viewBox="0 0 18 10" aria-hidden="true"><path d="M5 1 L1 5 L5 9 M1 5 H17" /></svg>
      </button>
      <button className="arrow next" type="button" aria-label="Next album">
        <svg viewBox="0 0 18 10" aria-hidden="true"><path d="M13 1 L17 5 L13 9 M17 5 H1" /></svg>
      </button>

      <div className="grain" aria-hidden="true" />

      <section className="detail" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="detail-close box lbl" type="button">Close / 閉じる</button>
        <div className="detail-logo logo" aria-label="The Weeknd album shelf">
          <div className="han">THE WEEKND</div>
          <div className="roman">XO ALBUM SHELF</div>
        </div>
        <div className="detail-inner">
          <div className="detail-copy">
            <div className="mask detail-subtitle lbl"><span className="rise" data-detail="subtitle" /></div>
            <div className="mask detail-title"><span id="detail-title" className="rise" data-detail="title" /></div>
            <div className="mask detail-meta lbl"><span className="rise" data-detail="meta" /></div>
            <div className="mask detail-synopsis"><span className="rise" data-detail="synopsis" /></div>
            <div className="mask detail-credit"><span className="rise" data-detail="credit" /></div>
            <div className="mask"><button className="watch box lbl rise" type="button" data-detail="watch">Listen / 開く</button></div>
          </div>
          <div className="poster-wrap">
            <svg viewBox="0 0 474 900" aria-hidden="true">
              <defs>
                <filter id="ink-filter" x="-35%" y="-35%" width="170%" height="170%">
                  <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="7" result="noise" />
                  <feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G" />
                </filter>
                <clipPath id="poster-clip">
                  <rect width="474" height="900" />
                </clipPath>
                <mask id="ink-mask" maskUnits="userSpaceOnUse" x="-200" y="-200" width="874" height="1300">
                  <g id="ink-blobs" filter="url(#ink-filter)" fill="#fff">
                    <circle cx="150" cy="330" r="0" data-delay="0" />
                    <circle cx="340" cy="600" r="0" data-delay="120" />
                    <circle cx="250" cy="120" r="0" data-delay="220" />
                    <circle cx="90" cy="760" r="0" data-delay="300" />
                    <circle cx="400" cy="250" r="0" data-delay="360" />
                    <circle cx="260" cy="860" r="0" data-delay="420" />
                    <circle cx="230" cy="470" r="0" data-delay="180" />
                  </g>
                </mask>
              </defs>
              <g clipPath="url(#poster-clip)" mask="url(#ink-mask)">
                <image id="poster-image" preserveAspectRatio="none" />
              </g>
            </svg>
          </div>
        </div>
      </section>
    </>
  );
}
