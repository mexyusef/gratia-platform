import React, { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, UserPlus, Search, Filter, MoreVertical, Mail, Phone, MapPin, Calendar, Shield, Activity } from 'lucide-react';

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Analyst', status: 'Active', lastLogin: '2 hours ago', projects: 5, avatar: '👨‍💼' },
    { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', role: 'Client', status: 'Active', lastLogin: '1 day ago', projects: 3, avatar: '👩‍💼' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Analyst', status: 'Inactive', lastLogin: '1 week ago', projects: 8, avatar: '👨‍🔬' },
    { id: 4, name: 'Emma Wilson', email: 'emma@example.com', role: 'Admin', status: 'Active', lastLogin: '30 min ago', projects: 12, avatar: '👩‍💻' },
  ];

  const userStats = [
    { label: 'Total Users', value: '1,234', change: '+12%', icon: Users },
    { label: 'Active Users', value: '1,089', change: '+8%', icon: Activity },
    { label: 'New Registrations', value: '45', change: '+23%', icon: UserPlus },
    { label: 'Analysts', value: '567', change: '+15%', icon: Shield },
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
                User Management
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Manage users, roles, and permissions ⚡
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {userStats.map((stat, index) => (
              <div key={index} className="glass-card animate-float hover:animate-glow" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{stat.label}</p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                  </div>
                  <stat.icon className="h-8 w-8 text-blue-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card animate-float" style={{ animationDelay: '0.2s' }}>
            <Tabs defaultValue="all-users" className="w-full">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <TabsList className="glass w-fit">
                  <TabsTrigger value="all-users">All Users</TabsTrigger>
                  <TabsTrigger value="analysts">Analysts</TabsTrigger>
                  <TabsTrigger value="clients">Clients</TabsTrigger>
                  <TabsTrigger value="admins">Admins</TabsTrigger>
                </TabsList>
                
                <div className="flex gap-3 mt-4 lg:mt-0">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="glass-panel pl-10 pr-4 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <Button className="glass-button">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </div>

              <TabsContent value="all-users" className="space-y-4">
                <div className="grid gap-4">
                  {users.map((user) => (
                    <div key={user.id} className="glass-panel hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{user.avatar}</div>
                          <div>
                            <h3 className="font-semibold text-slate-700 dark:text-slate-200">{user.name}</h3>
                            <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                              <span className="flex items-center">
                                <Mail className="h-3 w-3 mr-1" />
                                {user.email}
                              </span>
                              <span className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {user.lastLogin}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              user.status === 'Active' 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                            }`}>
                              {user.status}
                            </span>
                            <p className="text-sm text-slate-500 mt-1">{user.role}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{user.projects} projects</p>
                          </div>
                          <Button variant="ghost" size="sm" className="glass-button">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Other tab contents would be similar with filtered data */}
              <TabsContent value="analysts">
                <p className="text-center text-slate-500 py-8">Analyst users will be displayed here</p>
              </TabsContent>
              <TabsContent value="clients">
                <p className="text-center text-slate-500 py-8">Client users will be displayed here</p>
              </TabsContent>
              <TabsContent value="admins">
                <p className="text-center text-slate-500 py-8">Admin users will be displayed here</p>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default UsersPage;
