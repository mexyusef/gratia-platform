
import React from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, TrendingUp, Users, DollarSign, Activity, Target, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AnalyticsPage = () => {
  const kpiData = [
    { label: 'Total Revenue', value: '$342,891', change: '+18.2%', icon: DollarSign, trend: 'up' },
    { label: 'Active Users', value: '1,234', change: '+12.5%', icon: Users, trend: 'up' },
    { label: 'Projects Completed', value: '89', change: '+8.3%', icon: Target, trend: 'up' },
    { label: 'Avg. Project Value', value: '$15,623', change: '+15.7%', icon: TrendingUp, trend: 'up' },
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 28000, projects: 12, users: 850 },
    { month: 'Feb', revenue: 32000, projects: 15, users: 920 },
    { month: 'Mar', revenue: 35000, projects: 18, users: 1050 },
    { month: 'Apr', revenue: 41000, projects: 22, users: 1150 },
    { month: 'May', revenue: 38000, projects: 19, users: 1080 },
    { month: 'Jun', revenue: 45000, projects: 25, users: 1234 },
  ];

  const topPerformers = [
    { name: 'John Doe', projects: 12, revenue: '$48,500', rating: 4.9 },
    { name: 'Sarah Smith', projects: 10, revenue: '$42,300', rating: 4.8 },
    { name: 'Mike Johnson', projects: 8, revenue: '$38,700', rating: 4.7 },
    { name: 'Emma Wilson', projects: 15, revenue: '$55,200', rating: 4.9 },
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
                Analytics Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Comprehensive insights and performance metrics 📈
              </p>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData.map((kpi, index) => (
              <div key={index} className="glass-card animate-float hover:animate-glow" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{kpi.label}</p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {kpi.value}
                    </p>
                    <p className="text-sm text-green-600 font-medium flex items-center mt-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {kpi.change}
                    </p>
                  </div>
                  <kpi.icon className="h-8 w-8 text-blue-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card animate-float mb-8" style={{ animationDelay: '0.2s' }}>
            <Tabs defaultValue="overview" className="w-full">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <TabsList className="glass w-fit">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="revenue">Revenue</TabsTrigger>
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="users">Users</TabsTrigger>
                </TabsList>
                
                <div className="flex gap-3 mt-4 lg:mt-0">
                  <Button className="glass-button">
                    <Calendar className="h-4 w-4 mr-2" />
                    Last 30 Days
                  </Button>
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                </div>
              </div>

              <TabsContent value="overview" className="space-y-6">
                {/* Monthly Performance Chart */}
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Monthly Performance Trends
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-3">Revenue Trend</h4>
                      <div className="space-y-3">
                        {monthlyData.map((data, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-slate-600 dark:text-slate-300">{data.month}</span>
                            <div className="flex items-center space-x-3">
                              <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                <div 
                                  className="h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                                  style={{ width: `${(data.revenue / 50000) * 100}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                ${data.revenue.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-md font-medium text-slate-700 dark:text-slate-200 mb-3">Project Completion</h4>
                      <div className="space-y-3">
                        {monthlyData.map((data, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm text-slate-600 dark:text-slate-300">{data.month}</span>
                            <div className="flex items-center space-x-3">
                              <div className="w-32 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                <div 
                                  className="h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                                  style={{ width: `${(data.projects / 25) * 100}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                {data.projects} projects
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Top Performers */}
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Top Performing Analysts
                  </h3>
                  <div className="space-y-4">
                    {topPerformers.map((performer, index) => (
                      <div key={index} className="flex items-center justify-between p-4 glass-panel hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                            {performer.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-700 dark:text-slate-200">{performer.name}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Rating: {performer.rating}/5.0</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-700 dark:text-slate-200">{performer.revenue}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{performer.projects} projects</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="revenue">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4">Revenue Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-300">Detailed revenue breakdown and trends will be displayed here.</p>
                </div>
              </TabsContent>

              <TabsContent value="projects">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4">Project Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-300">Project performance metrics and analysis will be displayed here.</p>
                </div>
              </TabsContent>

              <TabsContent value="users">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4">User Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-300">User engagement and behavior analytics will be displayed here.</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AnalyticsPage;
