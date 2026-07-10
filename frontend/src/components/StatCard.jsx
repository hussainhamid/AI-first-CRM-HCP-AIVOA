export default function StatCard({
  title,

  value,

  color,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h4 className="text-slate-500">{title}</h4>

      <h1 className={`text-4xl font-bold mt-4 ${color}`}>{value}</h1>
    </div>
  );
}
