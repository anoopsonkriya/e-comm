import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4"
        >
          {/* Product Image */}
          <Skeleton className="h-52 w-full shrink-0 rounded-xl" />

          {/* Category */}
          <Skeleton className="mt-4 h-4 w-24" />

          {/* Product Title */}
          <div className="mt-2 flex h-12 flex-col gap-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </div>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-5 w-24" />
          </div>

          {/* Description */}
          <div className="mt-3 flex h-10 flex-col gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>

          {/* Price */}
          <div className="mt-auto pt-4">
            <Skeleton className="h-8 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loading;
