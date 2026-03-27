export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
