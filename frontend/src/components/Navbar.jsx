export default function Navbar() {
  return (
    <header className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold">AI-first CRM</h2>

        <p className="text-slate-500">Healthcare Professional Management</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          U
        </div>

        <span className="font-medium">User</span>
      </div>
    </header>
  );
}
