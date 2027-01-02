import { lazy, Suspense, useEffect, useState, Component, type ReactNode } from "react";
const TechText = lazy(() => import("./vendor/TechText"));
const ShapeWaves = lazy(() => import("./vendor/ShapeWaves"));
const FluidGlass = lazy(() => import("./vendor/FluidGlass"));
class EffectBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroEffects() {
  const [enabled, setEnabled] = useState(false);
  const [capable, setCapable] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 800px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => {
      setCapable(query.matches);
      setEnabled(query.matches);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return (
    <header className="site-hero">
      <div className="site-hero__live-background" aria-hidden="true">
        <img
          className="site-hero__shape-poster"
          src="/hero-shapes.svg"
          alt=""
          width="1024"
          height="1024"
        />
        {enabled && (
          <>
            <video
              className="site-hero__shape-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/hero-shapes.webm" type="video/webm" />
              <source src="/hero-shapes.mp4" type="video/mp4" />
            </video>
            <EffectBoundary>
              <Suspense fallback={null}>
                <ShapeWaves
                  text="NEVER FOLD"
                  onError={undefined}
                  fontWeight={500}
                  textSize={0.6}
                  shapes="mixed"
                  cellSize={10}
                  dotSize={0.75}
                  color="#c93742"
                  hoverColor="#f5d0d0"
                  backgroundColor="#080809"
                  speed={0.6}
                  scale={0.8}
                  contrast={1}
                  brightness={0.23}
                  flow={1.5}
                  direction={220}
                  fade={0.25}
                  interactive={false}
                  splashRadius={40}
                  splashStrength={0.4}
                  glow={0.4}
                  intro={true}
                  introDuration={1.6}
                  paused={false}
                />
              </Suspense>
            </EffectBoundary>
          </>
        )}
      </div>
      {enabled && (
        <div className="site-hero__glass" aria-hidden="true">
          <EffectBoundary>
            <Suspense fallback={null}>
              <FluidGlass
                text=""
                textColor={undefined}
                fontFamily={undefined}
                fontSize={undefined}
                src={undefined}
                shapes={undefined}
                onShapeChange={undefined}
                style={undefined}
                children={undefined}
                shape="prism"
                size={190}
                interaction="static"
                position={[0.83, 0.56]}
                background="transparent"
                color="#ffffff"
                tint={0}
                refraction={0.62}
                dispersion={0.05}
                frost={0}
                reflection={0.65}
                shadow={0.2}
                morphOnClick={false}
                idle={true}
                intro={false}
                spin={0.3}
                maxDevicePixelRatio={1}
              />
            </Suspense>
          </EffectBoundary>
        </div>
      )}
      <div className="site-hero__copy">
        <span className="eyebrow">NEVER FOLD MEDIA / TEXAS</span>
        <h1 className="site-hero__headline">
          <span className="site-hero__fallback">
            UNREPRESENTED<span>.</span>
          </span>
          {enabled && (
            <span className="site-hero__headline-effect" aria-hidden="true">
              <EffectBoundary>
                <Suspense fallback={null}>
                  <TechText
                    text="UNREPRESENTED"
                    style={undefined}
                    fontWeight={600}
                    fontSize={68}
                    intro="type"
                    introDuration={1.4}
                    align="left"
                    accentColor="#ef7777"
                    color="#eee8df"
                    reveal="letter"
                    draggable={false}
                    clickKick={false}
                    sweep={false}
                    labels={false}
                    specks={4}
                    guides={false}
                  />
                </Suspense>
              </EffectBoundary>
            </span>
          )}
        </h1>
        <p className="site-hero__tagline">The other side knows the system. You should too.</p>
        <p>Understand the paperwork. Find the resources. Know what to ask next.</p>
        <a className="btn btn-crimson" href="#site-folders">
          Find your folder ↓
        </a>
        {capable && (
          <button
            type="button"
            className="hero-effects-toggle"
            aria-pressed={!enabled}
            onClick={() => setEnabled(!enabled)}
          >
            {enabled ? "Turn off visual effects" : "Turn on visual effects"}
          </button>
        )}
        <small>Educational information. Not a law firm. Not case-specific legal advice.</small>
      </div>
    </header>
  );
}
