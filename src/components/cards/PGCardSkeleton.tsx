export function PGCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col animate-pulse">
      <div className="aspect-[4/3] bg-slate-200" />
      <div className="p-4 flex-1 flex flex-col">
        <div className="h-6 bg-slate-200 rounded-md w-3/4 mb-3" />
        <div className="h-4 bg-slate-200 rounded-md w-1/2 mb-4" />
        
        <div className="flex gap-2 mb-4 mt-2">
          <div className="h-6 bg-slate-200 rounded-lg w-16" />
          <div className="h-6 bg-slate-200 rounded-lg w-16" />
          <div className="h-6 bg-slate-200 rounded-lg w-16" />
        </div>
        
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="h-3 bg-slate-200 rounded-md w-12 mb-2" />
            <div className="h-6 bg-slate-200 rounded-md w-24" />
          </div>
          <div className="h-8 bg-slate-200 rounded-lg w-24" />
        </div>
      </div>
    </div>
  );
}
