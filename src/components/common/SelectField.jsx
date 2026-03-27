export default function SelectField({ options = [], className = '', ...props }) {
  return (
    <select
      className={`h-10 w-full rounded-md border border-borderSoft bg-white px-3 text-sm text-gray-700 focus:border-primary focus:outline-none ${className}`}
      {...props}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
