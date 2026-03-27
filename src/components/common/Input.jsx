export default function Input({ className = '', ...props }) {
  return (
    <input
      className={`h-10 w-full rounded-md border border-borderSoft px-3 text-sm text-gray-700 placeholder:text-gray-400 focus:border-primary focus:outline-none ${className}`}
      {...props}
    />
  )
}
