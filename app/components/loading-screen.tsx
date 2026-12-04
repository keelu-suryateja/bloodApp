type LoadingScreenProps = {
  message?: string;
};

type LoadingMarkProps = {
  className?: string;
};

export function LoadingMark({ className = "" }: LoadingMarkProps) {
  return (
    <svg
      className={`loading-mark ${className}`}
      viewBox="0 0 48 56"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 3C19 12 7 26 7 36a17 17 0 0 0 34 0C41 26 29 12 24 3Z"
        fill="currentColor"
      />
      <path
        d="M17 37c.7 4 3.4 6.5 7.5 7"
        stroke="white"
        strokeOpacity=".75"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function LoadingScreen({
  message = "Getting things ready",
}: LoadingScreenProps) {
  return (
    <main className="app-loader" role="status" aria-live="polite">
      <div className="app-loader-rings" aria-hidden="true">
        <div className="app-loader-orbit app-loader-orbit-outer">
          <span className="app-loader-orbit-dot app-loader-orbit-dot-one" />
          <span className="app-loader-orbit-dot app-loader-orbit-dot-two" />
        </div>
        <div className="app-loader-orbit app-loader-orbit-inner" />
        <div className="app-loader-emblem">
          <LoadingMark className="h-10 w-9" />
        </div>
      </div>
      <p className="app-loader-brand">BloodApp</p>
      <h1 className="app-loader-title">{message}</h1>
      <div className="app-loader-progress" aria-hidden="true">
        <span />
      </div>
      <p className="app-loader-caption">Connecting people who care</p>
      <span className="sr-only">Loading</span>
    </main>
  );
}
