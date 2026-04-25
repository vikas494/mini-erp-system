import { FolderKanban, CheckSquare, Clock, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  // We will replace these with real API data later
  const stats = [
    { name: 'Total Projects', value: '12', icon: FolderKanban, color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Active Tasks', value: '34', icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { name: 'Completed Tasks', value: '89', icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-100' },
    { name: 'Overdue', value: '3', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-gray-500">Welcome back. Here is what's happening across your projects today.</p>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="p-5 flex items-center">
                <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bg}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">{stat.name}</dt>
                    <dd className="text-2xl font-semibold text-gray-900">{stat.value}</dd>
                  </dl>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Placeholder for Recent Activity / Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-80 flex flex-col items-center justify-center text-gray-400">
          <p>Recent Projects List UI will go here</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 h-80 flex flex-col items-center justify-center text-gray-400">
          <p>Task Distribution Chart UI will go here</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;