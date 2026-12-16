import {Component, type ErrorInfo, type ReactNode, useEffect, useRef, useState} from 'react';
import {PROFILE} from './data/profile';
import {subscribeProfileLikes, toggleGlobalProfileLike} from './firebase';

const LIKE_KEY = 'beforov_profile_liked_v1';

function getInitialLiked(): boolean {
  try {
    return localStorage.getItem(LIKE_KEY) === '1';
  } catch {
    return false;
  }
}

function saveLocalLiked(liked: boolean): void {
  try {
    localStorage.setItem(LIKE_KEY, liked ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

function PixelHeart({filled}: {filled: boolean}) {
  return (
    <svg
      width="16"
      height="14"
      viewBox="0 0 11 10"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill={filled ? '#ff2a55' : '#e5e5e5'}
        d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z"
      />
      {filled ? (
        <path fill="#ffffff" d="M2 2h1v1H2V2z" />
      ) : (
        <path
          fill="#0d0d0d"
          d="M2 1h2v1h1v1h1V2h1V1h2v1h1v3H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V2h1V1z"
        />
      )}
    </svg>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-shell">
          <div className="pane p-6">
            <h3>Error</h3>
            <p className="muted">Unable to render this page. Reload to try again.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function BioPage() {
  const [liked, setLiked] = useState<boolean>(() => getInitialLiked());
  const [globalLikes, setGlobalLikes] = useState<number | null>(null);
  const [isSavingLike, setIsSavingLike] = useState<boolean>(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursorUrl = `${import.meta.env.BASE_URL}assets/cursors/arrow_rl.cur`;
    document.documentElement.style.setProperty('--site-cursor', `url("${cursorUrl}") 0 1`);
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      if (!progressRef.current) return;
      const doc = document.documentElement;
      const body = document.body;
      const top = doc.scrollTop || body.scrollTop;
      const max = (doc.scrollHeight || body.scrollHeight) - (doc.clientHeight || body.clientHeight);
      const pct = max > 0 ? (top / max) * 100 : 0;
      progressRef.current.style.width = `${pct}%`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return subscribeProfileLikes((count) => {
      setGlobalLikes(count);
    });
  }, []);

  const handleToggleLike = async () => {
    if (isSavingLike) return;

    const prevLiked = liked;
    const nextLiked = !prevLiked;
    const prevCount = globalLikes;

    setLiked(nextLiked);
    saveLocalLiked(nextLiked);
    setGlobalLikes((curr) => {
      if (curr === null) return nextLiked ? 1 : 0;
      return nextLiked ? curr + 1 : Math.max(0, curr - 1);
    });
    setIsSavingLike(true);

    try {
      const updatedCount = await toggleGlobalProfileLike(prevLiked);
      setGlobalLikes(updatedCount);
    } catch {
      setLiked(prevLiked);
      saveLocalLiked(prevLiked);
      setGlobalLikes(prevCount);
    } finally {
      setIsSavingLike(false);
    }
  };

  const formattedLikes =
    globalLikes === null ? '---' : String(globalLikes).padStart(3, '0');

  return (
    <>
      <div className="progress-wrap" aria-hidden="true">
        <div ref={progressRef} className="progress-bar" />
      </div>

      <div className="page-shell">
        <div className="layout">
          <main className="content">
            <section className="hero pane" aria-label="Profile">
              <div className="profile-details">
                <h3>{PROFILE.name}</h3>

                <img
                  src={PROFILE.avatarSrc}
                  alt={PROFILE.avatarAlt}
                  referrerPolicy="no-referrer"
                  width={200}
                  height={200}
                  className="profile-picture"
                />

                <button
                  type="button"
                  onClick={handleToggleLike}
                  disabled={isSavingLike}
                  aria-pressed={liked}
                  aria-label={liked ? 'Unlike profile' : 'Like profile'}
                  className={`like-btn-80s${liked ? ' is-liked' : ''}`}
                >
                  <span className="inline-flex items-center gap-2">
                    <PixelHeart filled={liked} />
                    <span>{liked ? 'LIKED' : 'LIKE'}</span>
                  </span>
                  <span>{formattedLikes}</span>
                </button>

                <dl className="fact-list">
                  <div>
                    <dt>Name</dt>
                    <dd>{PROFILE.name}</dd>
                  </div>
                  <div>
                    <dt>Pronouns</dt>
                    <dd>{PROFILE.pronouns}</dd>
                  </div>
                  <div>
                    <dt>About</dt>
                    <dd>{PROFILE.about}</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section className="pane-grid" id="about" aria-label="Biography">
              <article className="pane span-all">
                <h3>About me:</h3>
                <dl className="fact-list">
                  <div>
                    <dt>OS</dt>
                    <dd>{PROFILE.os}</dd>
                  </div>
                  <div>
                    <dt>Kernel</dt>
                    <dd>{PROFILE.kernel}</dd>
                  </div>
                  <div>
                    <dt>WM</dt>
                    <dd>{PROFILE.wm}</dd>
                  </div>
                  <div>
                    <dt>Shell</dt>
                    <dd>{PROFILE.shell}</dd>
                  </div>
                  <div>
                    <dt>Editor</dt>
                    <dd>{PROFILE.editor}</dd>
                  </div>
                  <div>
                    <dt>Languages</dt>
                    <dd>{PROFILE.languages}</dd>
                  </div>
                  <div>
                    <dt>Hobbies</dt>
                    <dd>{PROFILE.hobbies}</dd>
                  </div>
                  <div>
                    <dt>Fav. music</dt>
                    <dd>{PROFILE.favMusic}</dd>
                  </div>
                  <div>
                    <dt>Fav. color</dt>
                    <dd>
                      {PROFILE.favColor} <span className="swatch" aria-hidden="true" />
                    </dd>
                  </div>
                </dl>
              </article>

              <article className="pane">
                <h3>Setup:</h3>
                <p className="muted">
                  {PROFILE.os} with {PROFILE.wm}
                </p>
                <p className="muted">
                  About PC specs i have:
                  <br />
                  {PROFILE.setup.machine}
                  <br />
                  {PROFILE.setup.cpu}
                  <br />
                  {PROFILE.setup.ram}
                </p>
              </article>

              <article className="pane">
                <h3>Links:</h3>
                <p className="muted">How to reach me.</p>
                <ul className="chip-list">
                  {PROFILE.socials.map((social) => (
                    <li key={social.url}>
                      <a href={social.url} target="_blank" rel="noopener noreferrer me">
                        {social.handle}
                      </a>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="pane span-all">
                <blockquote>
                  <p>&ldquo;{PROFILE.quote}&rdquo;</p>
                </blockquote>
              </article>
            </section>
          </main>
        </div>

        <footer className="footer footer-badges">
          <div className="badge-row" role="group" aria-label="Web buttons">
            {PROFILE.buttons.map((btn) => {
              const img = (
                <img
                  src={btn.src}
                  alt={btn.alt}
                  width={btn.width ?? 88}
                  height={btn.height ?? 31}
                  referrerPolicy="no-referrer"
                />
              );

              return btn.href ? (
                <a
                  key={btn.src}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {img}
                </a>
              ) : (
                <span key={btn.src}>{img}</span>
              );
            })}
          </div>
          <p className="muted">{PROFILE.quote}</p>
        </footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <BioPage />
    </AppErrorBoundary>
  );
}
