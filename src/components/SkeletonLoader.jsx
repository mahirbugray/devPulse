export default function SkeletonLoader() {
  return (
    <div className="space-y-4">
      <div className="bg-gh-surface border border-gh-border rounded-xl p-6">
        <div className="flex gap-5">
          <div className="skeleton w-20 h-20 rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <div className="skeleton h-5 w-48 rounded" />
            <div className="skeleton h-3 w-72 rounded" />
            <div className="skeleton h-3 w-56 rounded" />
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3 mt-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton h-16 rounded-lg" />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton h-28 rounded-xl" />
        ))}
      </div>
    </div>
  )
}
