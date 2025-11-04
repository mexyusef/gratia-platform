import React, { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Plus, Search, Filter, Calendar, Users, DollarSign, Clock, BarChart, TrendingUp } from 'lucide-react';

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Market Analysis Q4 2024',
      client: 'TechCorp Inc.',
      analyst: 'John Doe',
      status: 'In Progress',
      priority: 'High',
      budget: '$15,000',
      deadline: '2024-12-31',
      progress: 75,
      description: 'Comprehensive market analysis for Q4 business strategy',
    },
    {
      id: 2,
      title: 'Customer Segmentation Study',
      client: 'RetailMax',
      analyst: 'Sarah Smith',
      status: 'Completed',
      priority: 'Medium',
      budget: '$8,500',
      deadline: '2024-11-15',
      progress: 100,
      description: 'Deep dive into customer behavior and segmentation patterns',
    },
    {
      id: 3,
      title: 'Financial Risk Assessment',
      client: 'BankCorp',
      analyst: 'Mike Johnson',
      status: 'Planning',
      priority: 'High',
      budget: '$22,000',
      deadline: '2025-02-28',
      progress: 10,
      description: 'Comprehensive financial risk evaluation and mitigation strategies',
    },
  ];

  const projectStats = [
    { label: 'Total Projects', value: '156', change: '+12%', icon: FileText },
    { label: 'Active Projects', value: '42', change: '+8%', icon: Clock },
    { label: 'Total Revenue', value: '$342K', change: '+18%', icon: DollarSign },
    { label: 'Avg. Completion', value: '87%', change: '+5%', icon: TrendingUp },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Planning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Medium': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full dashboard-bg">
        <AppSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center gap-2 mb-8">
            <SidebarTrigger className="glass-button p-2 rounded-lg" />
            <div className="glass-card animate-float">
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Project Management
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Track and manage all project workflows 📊
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {projectStats.map((stat, index) => (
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
            <Tabs defaultValue="all-projects" className="w-full">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <TabsList className="glass w-fit">
                  <TabsTrigger value="all-projects">All Projects</TabsTrigger>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="completed">Completed</TabsTrigger>
                  <TabsTrigger value="planning">Planning</TabsTrigger>
                </TabsList>
                
                <div className="flex gap-3 mt-4 lg:mt-0">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search projects..."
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
                    <Plus className="h-4 w-4 mr-2" />
                    New Project
                  </Button>
                </div>
              </div>

              <TabsContent value="all-projects" className="space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="glass-panel hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-200">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">{project.title}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{project.description}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                              {project.status}
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                              {project.priority}
                            </span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center text-slate-600 dark:text-slate-300">
                            <Users className="h-4 w-4 mr-2 text-blue-500" />
                            <div>
                              <p className="font-medium">{project.client}</p>
                              <p className="text-xs text-slate-500">Client</p>
                            </div>
                          </div>
                          <div className="flex items-center text-slate-600 dark:text-slate-300">
                            <BarChart className="h-4 w-4 mr-2 text-green-500" />
                            <div>
                              <p className="font-medium">{project.analyst}</p>
                              <p className="text-xs text-slate-500">Analyst</p>
                            </div>
                          </div>
                          <div className="flex items-center text-slate-600 dark:text-slate-300">
                            <DollarSign className="h-4 w-4 mr-2 text-purple-500" />
                            <div>
                              <p className="font-medium">{project.budget}</p>
                              <p className="text-xs text-slate-500">Budget</p>
                            </div>
                          </div>
                          <div className="flex items-center text-slate-600 dark:text-slate-300">
                            <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                            <div>
                              <p className="font-medium">{project.deadline}</p>
                              <p className="text-xs text-slate-500">Deadline</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Progress</span>
                            <span className="text-sm font-medium text-blue-600">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                            <div 
                              className="h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full transition-all duration-1000"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              {/* Other tab contents would be similar with filtered data */}
              <TabsContent value="active">
                <p className="text-center text-slate-500 py-8">Active projects will be displayed here</p>
              </TabsContent>
              <TabsContent value="completed">
                <p className="text-center text-slate-500 py-8">Completed projects will be displayed here</p>
              </TabsContent>
              <TabsContent value="planning">
                <p className="text-center text-slate-500 py-8">Projects in planning phase will be displayed here</p>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ProjectsPage;
