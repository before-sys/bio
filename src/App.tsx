import {useEffect, useState} from 'react';
import {PROFILE} from './data/profile';

const LIKE_KEY = 'beforov_profile_liked_v1';

function getInitialLiked(): boolean {
  try {
    return localStorage.getItem(LIKE_KEY) === '1';
  } catch {
    return false;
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
      {/* 8-bit pixel heart outline */}
      <path
        fill={filled ? '#ff2a55' : '#e5e5e5'}
        d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z"
      />
      {/* Hollow center when unliked, 80s specular pixel when liked */}
      {filled ? (
        <path fill="#ffffff" d="M2 2h1v1H2V2z" />
      ) : (
        <path
          fill="#111111"
          d="M2 1h2v1h1v1h1V2h1V1h2v1h1v3H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V2h1V1z"
        />
      )}
    </svg>
  );
}

export default function App() {
  const [liked, setLiked] = useState<boolean>(() => getInitialLiked());

  useEffect(() => {
    const cursorUrl = `${import.meta.env.BASE_URL}assets/cursors/arrow_rl.cur`;
    document.documentElement.style.setProperty('--site-cursor', `url("${cursorUrl}") 0 1`);
  }, []);

  const toggleLike = () => {
    setLiked((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(LIKE_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const likeCount = String(liked ? 1 : 0).padStart(3, '0');

  return (
    <div className="mx-auto w-[min(840px,calc(100%-1.5rem))] py-6 sm:py-10">
      <main className="grid gap-3">
        {/* Profile */}
        <section className="pane p-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex shrink-0 flex-col gap-2">
              <img
                src={PROFILE.avatarSrc}
                alt={PROFILE.avatarAlt}
                referrerPolicy="no-referrer"
                className="h-[184px] w-[184px] rounded-none border-2 border-white object-cover"
              />
              <button
                type="button"
                onClick={toggleLike}
                aria-pressed={liked}
                aria-label={liked ? 'Unlike profile' : 'Like profile'}
                className={`flex w-[184px] items-center justify-between border-2 border-b-4 px-2.5 py-1.5 text-xs font-bold tracking-wider transition-transform active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-white ${
                  liked
                    ? 'border-[#ff2a55] bg-[#1a0b10] text-white'
                    : 'border-[#52525b] bg-[#0b0b0b] text-[#e5e5e5] hover:border-white'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PixelHeart filled={liked} />
                  <span>{liked ? 'LIKED' : 'LIKE'}</span>
                </span>
                <span className="font-mono-clean text-[#a3a3a3]">{likeCount}</span>
              </button>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  {PROFILE.name}
                </h1>
                <span className="text-xs text-[#737373]">
                  &ldquo;{PROFILE.quote}&rdquo;
                </span>
              </div>

              <p className="mt-1.5 text-sm text-[#d4d4d8]">{PROFILE.about}</p>

              <dl className="mt-3 grid gap-1 text-[13px]">
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Pronouns</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.pronouns}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">OS</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.os}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Kernel</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.kernel}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">WM</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.wm}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Shell</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.shell}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Editor</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.editor}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Languages</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.languages}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Hobbies</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.hobbies}</dd>
                </div>
                <div className="flex flex-wrap gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Fav. music</dt>
                  <dd className="text-[#a3a3a3]">{PROFILE.favMusic}</dd>
                </div>
                <div className="flex flex-wrap items-center gap-x-2">
                  <dt className="font-semibold text-white after:content-[':']">Fav. color</dt>
                  <dd className="inline-flex items-center gap-2 text-[#a3a3a3]">
                    <span>{PROFILE.favColor}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-3.5 border border-[#52525b] bg-white"
                    />
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Setup + Links */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <section className="pane p-5">
            <h2 className="text-base font-bold text-white">Setup:</h2>
            <dl className="mt-2.5 grid gap-1 text-[13px]">
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-white after:content-[':']">Device</dt>
                <dd className="text-[#a3a3a3]">{PROFILE.setup.machine}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-white after:content-[':']">CPU</dt>
                <dd className="text-[#a3a3a3]">{PROFILE.setup.cpu}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-white after:content-[':']">RAM</dt>
                <dd className="text-[#a3a3a3]">{PROFILE.setup.ram}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-white after:content-[':']">OS</dt>
                <dd className="text-[#a3a3a3]">{PROFILE.os}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="text-white after:content-[':']">Kernel</dt>
                <dd className="text-[#a3a3a3]">{PROFILE.kernel}</dd>
              </div>
            </dl>
          </section>

          <section className="pane p-5">
            <h2 className="text-base font-bold text-white">Links:</h2>
            <ul className="mt-2.5 grid gap-1.5 text-[13px]">
              {PROFILE.socials.map((social) => (
                <li key={social.url} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[#737373]">{social.label}:</span>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="text-white hover:text-[#e5e5e5]"
                  >
                    {social.handle}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 88x31 Buttons */}
        <section className="pane p-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {PROFILE.buttons.map((btn) => {
              const img = (
                <img
                  src={btn.src}
                  alt={btn.alt}
                  width={btn.width ?? 88}
                  height={btn.height ?? 31}
                  referrerPolicy="no-referrer"
                  className="pixelated block"
                />
              );

              return btn.href ? (
                <a
                  key={btn.src}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block focus-visible:outline-2 focus-visible:outline-white"
                >
                  {img}
                </a>
              ) : (
                <span key={btn.src} className="inline-block">
                  {img}
                </span>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
