export default function ImagePlaceholder({
  width = "100%",
  height = "300px",
  text = "صورة توضيحية",
  className = ""
}) {
  return (
    <div
      className={`bg-dark-300 border-2 border-dashed border-dark-200 rounded-lg flex items-center justify-center ${className}`}
      style={{ width, height, minHeight: height }}
    >
      <div className="text-center p-4">
        <svg
          className="w-16 h-16 mx-auto mb-2 text-dark-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <p className="text-neutral-500 text-sm">{text}</p>
      </div>
    </div>
  );
}
