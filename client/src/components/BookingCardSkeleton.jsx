import { Skeleton } from "./ui/skeleton";

 export default function BookingCardSkeleton() {
    return (
      <div className="border border-neutral-200 border-l-4 border-l-neutral-100 overflow-hidden">
        {/* accent top strip */}
        <div className="h-1 bg-neutral-100 w-full" />
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-none bg-neutral-100" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-20 rounded-none bg-neutral-100" />
                <Skeleton className="h-5 w-36 rounded-none bg-neutral-100" />
              </div>
            </div>
            <Skeleton className="h-6 w-28 rounded-none bg-neutral-100" />
          </div>
          <Skeleton className="h-3.5 w-full rounded-none bg-neutral-100 mb-2" />
          <Skeleton className="h-3.5 w-4/5 rounded-none bg-neutral-100 mb-5" />
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-10 rounded-none bg-neutral-100" />
            <Skeleton className="h-10 rounded-none bg-neutral-100" />
            <Skeleton className="h-10 rounded-none bg-neutral-100" />
          </div>
        </div>
      </div>
    );
  }