import React, { useContext, useMemo } from 'react';
import { DataContext } from '../../context/DataContext';
import StatCard from '../../components/common/StatCard';
import { Calendar, Users, User } from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell 
} from 'recharts';

export default function AdminDashboard() {
  const { users, events, registrations } = useContext(DataContext);
  
  // Memoize data for charts
  const chartData = useMemo(() => {
    const categories = {};
    events.forEach(event => {
      if (!categories[event.category]) {
        categories[event.category] = { name: event.category, value: 0 };
      }
      categories[event.category].value += 1;
    });
    
    const registrationTrend = registrations.reduce((acc, reg) => {
      const event = events.find(e => e.id === reg.eventId);
      if (event) {
        const month = new Date(event.date).toLocaleString('default', { month: 'short' });
        if (!acc[month]) {
          acc[month] = { name: month, registrations: 0 };
        }
        acc[month].registrations += 1;
      }
      return acc;
    }, {});

    return {
      categoryData: Object.values(categories),
      trendData: Object.values(registrationTrend),
    };
  }, [events, registrations]);
  
  const PIE_COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe'];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Events" value={events.length} icon={Calendar} />
        <StatCard title="Total Participants" value={registrations.length} icon={Users} />
        <StatCard title="Total Users" value={users.length} icon={User} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-white dark:bg-gray-950 rounded-lg shadow border dark:border-gray-800">
          <h2 className="text-xl font-bold mb-4">Registration Trends</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.trendData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="registrations" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="p-6 bg-white dark:bg-gray-950 rounded-lg shadow border dark:border-gray-800">
          <h2 className="text-xl font-bold mb-4">Events by Category</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {chartData.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}