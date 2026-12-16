export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"
      />
    </svg>
  );
}

export function Laurel() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M22 54C10 46 8 30 14 18M42 54c12-8 14-24 8-36" />
        <path d="M15 44c-5 0-8-3-9-7 4-1 8 1 9 7zM13 34c-5-1-7-5-7-9 4 0 8 3 7 9zM14 25c-4-2-5-6-4-10 4 1 6 5 4 10zM50 44c5 0 8-3 9-7-4-1-8 1-9 7zM51 34c5-1 7-5 7-9-4 0-8 3-7 9zM50 25c4-2 5-6 4-10-4 1-6 5-4 10z" />
        <path d="M32 16l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
      </g>
    </svg>
  );
}

export function Logo({ className = "logo" }: { className?: string }) {
  return (
    <span className={className}>
      <i>dr.</i>Rahul Reddy
    </span>
  );
}
