function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Siri Photography Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">Total Clients</h2>
          <p className="text-3xl font-bold mt-2">24</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">Upcoming Events</h2>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">Pending Forms</h2>
          <p className="text-3xl font-bold mt-2">8</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">Completed Forms</h2>
          <p className="text-3xl font-bold mt-2">16</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;