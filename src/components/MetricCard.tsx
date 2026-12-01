const MetricCard = () => {
  return (
    <div className="p-4 bg-gray-200 rounded-lg flex gap-4">
      <div className="size-20 bg-white flex-1 p-4 rounded-xl">
        <h1 className="text-slate-500 font-bold uppercase text-xl">
          Activities
        </h1>
        <h2 className="text-lg">1238</h2>
      </div>
      <div className="size-20 bg-white flex-1 p-4 rounded-xl">
        <h1 className="text-slate-500 font-bold uppercase text-xl">Volume</h1>
        <h2 className="text-lg">7908.5 km</h2>
      </div>
      <div className="size-20 bg-white flex-1 p-4 rounded-xl">
        <h1 className="text-slate-500 font-bold uppercase text-xl">
          Longset Session
        </h1>
        <h2 className="text-lg">79.0 km</h2>
      </div>
      <div className="size-20 bg-white flex-1 p-4 rounded-xl">
        <h1 className="text-slate-500 font-bold uppercase text-xl">
          Sport Mix
        </h1>
        <h2 className="text-lg">Run: 473 * Workout: 39</h2>
      </div>
    </div>
  );
};

export default MetricCard;
