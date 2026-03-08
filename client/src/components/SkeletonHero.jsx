export default function SkeletonHero() {
  return (
    <div className="bg-gray-100 animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col gap-4 max-w-xl">
          <div className="h-3 w-32 bg-gray-300 rounded-full" />
          <div className="h-10 w-3/4 bg-gray-300 rounded-xl" />
          <div className="h-10 w-1/2 bg-gray-300 rounded-xl" />
          <div className="h-4 w-full bg-gray-200 rounded-full mt-2" />
          <div className="h-4 w-2/3 bg-gray-200 rounded-full" />
          <div className="flex gap-3 mt-4">
            <div className="h-11 w-36 bg-gray-300 rounded-xl" />
            <div className="h-11 w-36 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
