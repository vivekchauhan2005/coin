function Skeleton({ w, h, rounded }) {
  return (
    <div
      className={`bg-gray-200 animate-pulse ${rounded ? 'rounded-full' : 'rounded'}`}
      style={{ width: w, height: h }}
    />
  )
}

function LoadingSpinner() {
  return (
    <div className="space-y-6">
      {/* Two card skeletons */}
      <div className="flex flex-col md:flex-row gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="flex-1 bg-white rounded-xl border border-gray-200 p-5 space-y-4">
            <Skeleton w="160px" h="20px" />
            <div className="space-y-3">
              <Skeleton w="100%" h="16px" />
              <Skeleton w="100%" h="16px" />
            </div>
            <Skeleton w="100%" h="48px" />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4">
        <Skeleton w="140px" h="20px" />
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton w="16px" h="16px" />
            <Skeleton w="28px" h="28px" rounded />
            <Skeleton w="80px" h="14px" />
            <Skeleton w="100px" h="14px" />
            <div className="flex-1" />
            <Skeleton w="70px" h="14px" />
            <Skeleton w="70px" h="14px" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default LoadingSpinner
