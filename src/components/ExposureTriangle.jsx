import { useId, useState } from 'react';

// Each slider walks through real camera steps (full stops).
const APERTURES = [1.8, 2.8, 4, 5.6, 8, 11, 16, 22];
const SHUTTERS = [
  { label: '1/1000', seconds: 1 / 1000 },
  { label: '1/500', seconds: 1 / 500 },
  { label: '1/250', seconds: 1 / 250 },
  { label: '1/125', seconds: 1 / 125 },
  { label: '1/60', seconds: 1 / 60 },
  { label: '1/30', seconds: 1 / 30 },
  { label: '1/15', seconds: 1 / 15 },
  { label: '1/4', seconds: 1 / 4 },
];
const ISOS = [100, 200, 400, 800, 1600, 3200, 6400];

// f/8, 1/125 s, ISO 400 is treated as the "correct" exposure for the sample scene.
const DEFAULT = { ap: 4, sh: 3, iso: 2 };

function exposureStops({ ap, sh, iso }) {
  // Each full aperture stop is a factor of √2 in f-number, so stops = 2·log2(N/8).
  const apertureStops = -2 * Math.log2(APERTURES[ap] / 8);
  const shutterStops = Math.log2(SHUTTERS[sh].seconds * 125);
  const isoStops = Math.log2(ISOS[iso] / 400);
  return apertureStops + shutterStops + isoStops;
}

function Slider({ label, value, max, display, hint, onChange }) {
  const id = useId();
  return (
    <div className="slider">
      <div className="slider-head">
        <label htmlFor={id}><b>{label}</b></label>
        <span className="slider-value" aria-live="polite">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max={max}
        step="1"
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className="slider-hint">{hint}</span>
    </div>
  );
}

export default function ExposureTriangle() {
  const [settings, setSettings] = useState(DEFAULT);
  const set = (key) => (value) => setSettings((s) => ({ ...s, [key]: value }));

  const stops = Math.round(exposureStops(settings) * 3) / 3;
  const brightness = Math.min(3, Math.max(0.12, 2 ** (stops * 0.6)));
  const backgroundBlur = Math.max(0, (4 - settings.ap) * 2.2);
  const motionBlur = settings.sh * 1.4;
  const grain = (settings.iso / 6) * 0.55;

  let verdict = 'Well exposed';
  let verdictColor = '#9ad3a8';
  if (stops > 0.4) {
    verdict = `Too bright, +${stops.toFixed(1)} stops`;
    verdictColor = '#f0a070';
  } else if (stops < -0.4) {
    verdict = `Too dark, ${stops.toFixed(1)} stops`;
    verdictColor = '#f0a070';
  }

  return (
    <div className="triangle">
      <div className="triangle-controls">
        <div>
          <h2>The exposure triangle</h2>
          <p>Three settings decide how bright your photo is. Move them and watch what each one does to the picture.</p>
        </div>
        <Slider
          label="Aperture"
          value={settings.ap}
          max={APERTURES.length - 1}
          display={`f/${APERTURES[settings.ap]}`}
          hint="Small f-number: brighter, blurrier background."
          onChange={set('ap')}
        />
        <Slider
          label="Shutter speed"
          value={settings.sh}
          max={SHUTTERS.length - 1}
          display={`${SHUTTERS[settings.sh].label} s`}
          hint="Slower: brighter, but moving things smear."
          onChange={set('sh')}
        />
        <Slider
          label="ISO"
          value={settings.iso}
          max={ISOS.length - 1}
          display={`ISO ${ISOS[settings.iso]}`}
          hint="Higher: brighter, but grainier."
          onChange={set('iso')}
        />
      </div>

      <div className="triangle-preview">
        <div className="scene" role="img" aria-label={`Sample landscape photo. ${verdict}.`}>
          <div className="scene-layer" style={{ filter: `brightness(${brightness})` }}>
            <svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true" style={{ filter: `blur(${backgroundBlur}px)` }}>
              <rect width="600" height="400" fill="#9CC3D9" />
              <circle cx="470" cy="90" r="38" fill="#F6E3A1" />
              <path d="M0 260 L120 170 L230 250 L340 150 L470 240 L600 180 L600 400 L0 400Z" fill="#5E7F6E" />
              <path d="M0 310 Q150 270 300 300 T600 290 L600 400 L0 400Z" fill="#3F5E4C" />
            </svg>
            <svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
              <rect x="250" y="200" width="16" height="140" fill="#2B2A26" />
              <circle cx="258" cy="190" r="42" fill="#C0532A" />
            </svg>
            <svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true" style={{ filter: `blur(${motionBlur}px)` }}>
              <path d="M400 120 q18 -16 36 0 q18 -16 36 0" fill="none" stroke="#1C1B19" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
          <svg aria-hidden="true" style={{ opacity: grain, mixBlendMode: 'overlay' }}>
            <filter id="grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
          </svg>
        </div>
        <div className="verdict-row">
          <span className="verdict" style={{ color: verdictColor }} aria-live="polite">{verdict}</span>
          <button type="button" className="btn-ghost" onClick={() => setSettings(DEFAULT)}>
            Reset to a good exposure
          </button>
        </div>
      </div>
    </div>
  );
}
