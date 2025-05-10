import clsx from "clsx"

export const Check = ({ hide }: { hide: boolean }) => (
  <svg
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    className={clsx(
      "w-6 h-6 fill-none stroke-white duration-300 ease-in-out",
      !hide && "delay-75"
    )}
    style={{ clipPath: `inset(0 ${hide ? '100%' : '0'} 0 0)` }}
    viewBox="0 0 24 24"
  >
    <path d="M20 6 9 17l-5-5"></path>
  </svg>
)