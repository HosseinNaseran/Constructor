import Skeleton from "./Skeleton";

export default function ProductCardSkeleton() {
  return (
    <div className="p-8 flex flex-col items-center border border-border-main bg-card rounded-2xl">
      <Skeleton className="w-36 h-36 mb-4" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2 mb-4" />
      <Skeleton className="h-5 w-20" />
    </div>
  );
}