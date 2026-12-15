export default function Card({ title, action, children, className = "" }) {
  return (
    <div className={`bg-card p-6 rounded-2xl shadow-sm border border-border-main${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && <h2 className="text-lg font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}