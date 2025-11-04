
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, BarChart3, FileText, Settings, TrendingUp, Activity } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { title: 'Total Users', value: '1,234', icon: Users, change: '+12%', trend: 'up' },
    { title: 'Active Projects', value: '89', icon: FileText, change: '+5%', trend: 'up' },
    { title: 'Revenue', value: '$45,678', icon: BarChart3, change: '+18%', trend: 'up' },
    { title: 'System Health', value: '99.9%', icon: Settings, change: '+0.1%', trend: 'up' },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full dashboard-bg">
        <AppSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center gap-2 mb-8">
            <SidebarTrigger className="glass-button p-2 rounded-lg" />
            <div className="glass-card animate-float">
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Welcome back, {user?.name} ✨
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card animate-float hover:animate-glow" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <h3 className="text-sm font-medium text-slate-600 dark:text-slate-300">
                    {stat.title}
                  </h3>
                  <stat.icon className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <p className="text-xs flex items-center mt-1">
                    <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    <span className="text-green-600 font-medium">{stat.change}</span>
                    <span className="text-slate-500 ml-1">from last month</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card animate-float" style={{ animationDelay: '0.2s' }}>
              <div className="mb-6">
                <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Recent Activity
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Latest platform activities</p>
              </div>
              <div className="space-y-4">
                {[
                  { status: 'success', message: 'New analyst registered', time: '2 minutes ago', color: 'bg-green-500' },
                  { status: 'info', message: 'Project workflow completed', time: '15 minutes ago', color: 'bg-blue-500' },
                  { status: 'warning', message: 'Client requested consultation', time: '1 hour ago', color: 'bg-yellow-500' },
                  { status: 'info', message: 'System backup completed', time: '2 hours ago', color: 'bg-indigo-500' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 glass-panel hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-200">
                    <div className={`w-3 h-3 ${activity.color} rounded-full animate-pulse`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{activity.message}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card animate-float" style={{ animationDelay: '0.3s' }}>
              <div className="mb-6">
                <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Quick Actions
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Common administrative tasks</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: 'Manage Users', href: '/admin/users' },
                  { icon: FileText, label: 'View Reports', href: '/admin/projects' },
                  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
                  { icon: Settings, label: 'Settings', href: '/admin/settings' },
                ].map((action, index) => (
                  <a 
                    key={index}
                    href={action.href}
                    className="glass-panel hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-200 hover:scale-105 group cursor-pointer text-center"
                  >
                    <action.icon className="h-8 w-8 mb-3 text-blue-500 mx-auto group-hover:scale-110 transition-transform duration-200" />
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{action.label}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 glass-card animate-float" style={{ animationDelay: '0.4s' }}>
            <div className="mb-6">
              <h2 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                System Performance
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm">Real-time metrics and insights</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'CPU Usage', value: '45%', color: 'from-green-400 to-green-600' },
                { label: 'Memory Usage', value: '68%', color: 'from-yellow-400 to-yellow-600' },
                { label: 'Disk Space', value: '23%', color: 'from-blue-400 to-blue-600' },
              ].map((metric, index) => (
                <div key={index} className="glass-panel text-center">
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">{metric.label}</p>
                  <p className={`text-2xl font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                    {metric.value}
                  </p>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-3">
                    <div 
                      className={`h-2 bg-gradient-to-r ${metric.color} rounded-full transition-all duration-1000`}
                      style={{ width: metric.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
