export default function Card({ icon, title, className = "", children }) {
  return (
    <div
      className={`rounded-2xl border border-space-border bg-space-card/60 p-6 backdrop-blur-sm ${className}`}
    >
      {title && (
        <div className="mb-4 flex items-center gap-2">
          {icon && <span className="text-lg">{icon}</span>}
          <h2 className="font-semibold text-white">{title}</h2>
        </div>
      )}
      {children}
    </div>
  );
}
