function ResultItem({ name, image }) {
  return (
    <div className="flex flex-col items-center p-5 rounded-2xl shadow-lg bg-white w-full gap-2">
      <span className="text-sm font-medium text-gray-400">{name}</span>

      <img
        src={image}
        alt={`Hasil ${name}`}
        className="w-full h-auto rounded-lg border border-gray-200"
      />
    </div>
  );
}
export default ResultItem;
