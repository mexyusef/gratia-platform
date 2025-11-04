
import React, { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, User, Shield, Bell, Database, Mail, Palette, Globe, Key, Save } from 'lucide-react';

const SettingsPage = () => {
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: false,
    weeklyReports: true,
    securityAlerts: true,
  });

  const [systemSettings, setSystemSettings] = useState({
    maintenanceMode: false,
    autoBackup: true,
    dataRetention: '365',
    maxFileSize: '50',
  });

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full dashboard-bg">
        <AppSidebar />
        <main className="flex-1 p-6">
          <div className="flex items-center gap-2 mb-8">
            <SidebarTrigger className="glass-button p-2 rounded-lg" />
            <div className="glass-card animate-float">
              <h1 className="text-4xl font-heading font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                System Settings
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2">
                Configure platform settings and preferences ⚙️
              </p>
            </div>
          </div>

          <div className="glass-card animate-float" style={{ animationDelay: '0.2s' }}>
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="glass w-fit mb-6">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="system">System</TabsTrigger>
                <TabsTrigger value="appearance">Appearance</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Globe className="h-5 w-5 mr-2 text-blue-500" />
                    Platform Configuration
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Platform Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Gratia Admin"
                        className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Support Email
                      </label>
                      <input
                        type="email"
                        defaultValue="support@gratia.com"
                        className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Default Language
                      </label>
                      <select className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400">
                        <option>English (US)</option>
                        <option>English (UK)</option>
                        <option>Spanish</option>
                        <option>French</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Timezone
                      </label>
                      <select className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400">
                        <option>UTC-8 (Pacific)</option>
                        <option>UTC-5 (Eastern)</option>
                        <option>UTC+0 (GMT)</option>
                        <option>UTC+1 (CET)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <User className="h-5 w-5 mr-2 text-green-500" />
                    User Defaults
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Default User Role
                      </label>
                      <select className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400">
                        <option>Client</option>
                        <option>Analyst</option>
                        <option>Admin</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Session Timeout (minutes)
                      </label>
                      <input
                        type="number"
                        defaultValue="30"
                        className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-red-500" />
                    Authentication & Security
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 glass-panel">
                      <div>
                        <h4 className="font-medium text-slate-700 dark:text-slate-200">Two-Factor Authentication</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Require 2FA for all admin users</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 glass-panel">
                      <div>
                        <h4 className="font-medium text-slate-700 dark:text-slate-200">Password Complexity</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Enforce strong password requirements</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 glass-panel">
                      <div>
                        <h4 className="font-medium text-slate-700 dark:text-slate-200">IP Whitelist</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Restrict access to specific IP addresses</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Key className="h-5 w-5 mr-2 text-yellow-500" />
                    API Keys & Access
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 glass-panel">
                      <div>
                        <h4 className="font-medium text-slate-700 dark:text-slate-200">Production API Key</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">*********************abc123</p>
                      </div>
                      <Button className="glass-button">Regenerate</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 glass-panel">
                      <div>
                        <h4 className="font-medium text-slate-700 dark:text-slate-200">Development API Key</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-mono">*********************def456</p>
                      </div>
                      <Button className="glass-button">Regenerate</Button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-orange-500" />
                    Notification Preferences
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-4 glass-panel">
                        <div>
                          <h4 className="font-medium text-slate-700 dark:text-slate-200 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </h4>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {key === 'emailNotifications' && 'Receive notifications via email'}
                            {key === 'pushNotifications' && 'Browser push notifications'}
                            {key === 'weeklyReports' && 'Weekly summary reports'}
                            {key === 'securityAlerts' && 'Security and login alerts'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer" 
                            checked={value}
                            onChange={(e) => setNotifications(prev => ({ ...prev, [key]: e.target.checked }))}
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="system" className="space-y-6">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Database className="h-5 w-5 mr-2 text-purple-500" />
                    System Configuration
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(systemSettings).map(([key, value]) => (
                      <div key={key} className="p-4 glass-panel">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-slate-700 dark:text-slate-200 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                              {key === 'maintenanceMode' && 'Enable maintenance mode'}
                              {key === 'autoBackup' && 'Automatic daily backups'}
                              {key === 'dataRetention' && 'Data retention period (days)'}
                              {key === 'maxFileSize' && 'Maximum file upload size (MB)'}
                            </p>
                          </div>
                          {typeof value === 'boolean' ? (
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input 
                                type="checkbox" 
                                className="sr-only peer" 
                                checked={value}
                                onChange={(e) => setSystemSettings(prev => ({ ...prev, [key]: e.target.checked }))}
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                          ) : (
                            <input
                              type="number"
                              value={value}
                              onChange={(e) => setSystemSettings(prev => ({ ...prev, [key]: e.target.value }))}
                              className="glass-panel w-24 px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="appearance" className="space-y-6">
                <div className="glass-panel">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Palette className="h-5 w-5 mr-2 text-pink-500" />
                    Theme & Appearance
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Color Scheme
                      </label>
                      <select className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400">
                        <option>Azure Blue (Default)</option>
                        <option>Royal Purple</option>
                        <option>Emerald Green</option>
                        <option>Sunset Orange</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Glass Effect Intensity
                      </label>
                      <select className="glass-panel w-full px-3 py-2 text-sm rounded-lg border-none outline-none focus:ring-2 focus:ring-blue-400">
                        <option>Subtle</option>
                        <option>Medium</option>
                        <option>Strong</option>
                      </select>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <div className="flex justify-end mt-8">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
                  <Save className="h-4 w-4 mr-2" />
                  Save All Settings
                </Button>
              </div>
            </Tabs>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default SettingsPage;
