import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Edit3, 
  Save, 
  Eye,
  Trash2,
  Plus,
  Check,
  X
} from 'lucide-react';
import { 
  contentStore, 
  plansStore, 
  dailyPlansStore, 
  elitePlansStore,
  chatStore,
  settingsStore,
  adminAuth,
  type Plan,
  type ChatMessage,
  type SiteContent,
  type AdminSettings
} from '@/data/store';

type Tab = 'dashboard' | 'content' | 'plans' | 'chat' | 'settings';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Content state
  const [content, setContent] = useState<SiteContent>(contentStore.get());
  const [plans, setPlans] = useState<Plan[]>(plansStore.get());
  const [, setDailyPlans] = useState<Plan[]>(dailyPlansStore.get());
  const [, setElitePlans] = useState<Plan[]>(elitePlansStore.get());
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(chatStore.get());
  const [settings, setSettings] = useState<AdminSettings>(settingsStore.get());
  
  // Editing state
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [showAddPlan, setShowAddPlan] = useState(false);
  const [newPlan, setNewPlan] = useState<Partial<Plan>>({});

  // Check login status
  useEffect(() => {
    setIsLoggedIn(adminAuth.isLoggedIn());
  }, []);

  // Refresh data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setChatMessages(chatStore.get());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = () => {
    if (adminAuth.login(password)) {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid password');
    }
  };

  const handleLogout = () => {
    adminAuth.logout();
    setIsLoggedIn(false);
  };

  const handleSaveContent = () => {
    contentStore.set(content);
    alert('Content saved successfully!');
  };

  const handleSaveSettings = () => {
    settingsStore.set(settings);
    alert('Settings saved successfully!');
  };

  const handleAddPlan = () => {
    if (newPlan.name && newPlan.price) {
      plansStore.add(newPlan as Omit<Plan, 'id'>);
      setPlans(plansStore.get());
      setShowAddPlan(false);
      setNewPlan({});
    }
  };

  const handleUpdatePlan = (plan: Plan) => {
    plansStore.update(plan.id, plan);
    setPlans(plansStore.get());
    setEditingPlan(null);
  };

  const handleDeletePlan = (id: string) => {
    if (confirm('Are you sure you want to delete this plan?')) {
      plansStore.delete(id);
      setPlans(plansStore.get());
    }
  };

  const handleResetAll = () => {
    if (confirm('Are you sure you want to reset all data to defaults?')) {
      contentStore.reset();
      plansStore.reset();
      dailyPlansStore.reset();
      elitePlansStore.reset();
      setContent(contentStore.get());
      setPlans(plansStore.get());
      setDailyPlans(dailyPlansStore.get());
      setElitePlans(elitePlansStore.get());
      alert('All data reset to defaults!');
    }
  };

  const handleReplyToChat = (userId: string, message: string) => {
    chatStore.add({
      userId,
      username: 'Admin',
      message,
      type: 'admin',
      read: true
    });
    setChatMessages(chatStore.get());
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-gray-500">KillByte Solution</p>
          </div>
          
          <div className="glass-panel rounded-2xl p-6">
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Enter admin password"
                className="admin-input"
              />
            </div>
            
            {loginError && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                {loginError}
              </div>
            )}
            
            <button
              onClick={handleLogin}
              className="w-full admin-btn"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="admin-sidebar hidden md:flex flex-col">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white">KillByte</h2>
                <p className="text-xs text-gray-500">Admin Panel</p>
              </div>
            </div>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {[
              { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
              { id: 'content', icon: Edit3, label: 'Content' },
              { id: 'plans', icon: Eye, label: 'Plans' },
              { id: 'chat', icon: MessageSquare, label: 'Live Chat' },
              { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-red-500/20 text-red-400'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          
          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 admin-content">
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between mb-6">
            <h2 className="font-bold text-white capitalize">{activeTab}</h2>
            <button onClick={handleLogout} className="p-2 text-gray-400">
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Dashboard</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">{plans.length}</div>
                  <div className="text-sm text-gray-500">Total Plans</div>
                </div>
                <div className="glass-card rounded-2xl p-6">
                  <div className="text-3xl font-bold text-white mb-1">{chatMessages.filter(m => m.type === 'user').length}</div>
                  <div className="text-sm text-gray-500">Total Messages</div>
                </div>
                <div className="glass-card rounded-2xl p-6">
                  <div className="text-3xl font-bold text-red-400 mb-1">{chatStore.getUnreadCount()}</div>
                  <div className="text-sm text-gray-500">Unread Messages</div>
                </div>
                <div className="glass-card rounded-2xl p-6">
                  <div className="text-3xl font-bold text-green-400 mb-1">Online</div>
                  <div className="text-sm text-gray-500">System Status</div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-white mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => setActiveTab('content')} className="admin-btn">
                    Edit Content
                  </button>
                  <button onClick={() => setActiveTab('plans')} className="admin-btn">
                    Manage Plans
                  </button>
                  <button onClick={handleResetAll} className="px-4 py-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors">
                    Reset All Data
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Content Editor */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Content Editor</h2>
                <button onClick={handleSaveContent} className="admin-btn flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Changes
                </button>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Badge</label>
                  <input
                    type="text"
                    value={content.hero.badge}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, badge: e.target.value } })}
                    className="admin-input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Title</label>
                  <input
                    type="text"
                    value={content.hero.title}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, title: e.target.value } })}
                    className="admin-input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Subtitle</label>
                  <input
                    type="text"
                    value={content.hero.subtitle}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, subtitle: e.target.value } })}
                    className="admin-input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Hero Description</label>
                  <textarea
                    value={content.hero.description}
                    onChange={(e) => setContent({ ...content, hero: { ...content.hero, description: e.target.value } })}
                    className="admin-input admin-textarea"
                  />
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="font-semibold text-white mb-4">Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">L4 Power</label>
                      <input
                        type="text"
                        value={content.stats.l4Power}
                        onChange={(e) => setContent({ ...content, stats: { ...content.stats, l4Power: e.target.value } })}
                        className="admin-input"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">L7 Power</label>
                      <input
                        type="text"
                        value={content.stats.l7Power}
                        onChange={(e) => setContent({ ...content, stats: { ...content.stats, l7Power: e.target.value } })}
                        className="admin-input"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="font-semibold text-white mb-4">About Section</h3>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">About Title</label>
                    <input
                      type="text"
                      value={content.about.title}
                      onChange={(e) => setContent({ ...content, about: { ...content.about, title: e.target.value } })}
                      className="admin-input"
                    />
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm text-gray-400 mb-2">About Description</label>
                    <textarea
                      value={content.about.description}
                      onChange={(e) => setContent({ ...content, about: { ...content.about, description: e.target.value } })}
                      className="admin-input admin-textarea"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Plans Manager */}
          {activeTab === 'plans' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Plans Manager</h2>
                <button onClick={() => setShowAddPlan(true)} className="admin-btn flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Plan
                </button>
              </div>

              {/* Add Plan Form */}
              {showAddPlan && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-semibold text-white mb-4">Add New Plan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Plan Name"
                      value={newPlan.name || ''}
                      onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                      className="admin-input"
                    />
                    <input
                      type="text"
                      placeholder="Price"
                      value={newPlan.price || ''}
                      onChange={(e) => setNewPlan({ ...newPlan, price: e.target.value })}
                      className="admin-input"
                    />
                    <input
                      type="text"
                      placeholder="Duration"
                      value={newPlan.duration || ''}
                      onChange={(e) => setNewPlan({ ...newPlan, duration: e.target.value })}
                      className="admin-input"
                    />
                    <input
                      type="text"
                      placeholder="Concurrents"
                      value={newPlan.concurrents || ''}
                      onChange={(e) => setNewPlan({ ...newPlan, concurrents: e.target.value })}
                      className="admin-input"
                    />
                  </div>
                  <div className="flex gap-4 mt-4">
                    <button onClick={handleAddPlan} className="admin-btn">Add Plan</button>
                    <button onClick={() => setShowAddPlan(false)} className="px-4 py-2 rounded-lg border border-white/10 text-gray-400 hover:bg-white/5">
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Plans List */}
              <div className="space-y-4">
                {plans.map((plan) => (
                  <div key={plan.id} className="glass-card rounded-2xl p-4">
                    {editingPlan?.id === plan.id ? (
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          value={editingPlan.name}
                          onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                          className="admin-input"
                        />
                        <input
                          type="text"
                          value={editingPlan.price}
                          onChange={(e) => setEditingPlan({ ...editingPlan, price: e.target.value })}
                          className="admin-input"
                        />
                        <input
                          type="text"
                          value={editingPlan.duration}
                          onChange={(e) => setEditingPlan({ ...editingPlan, duration: e.target.value })}
                          className="admin-input"
                        />
                        <input
                          type="text"
                          value={editingPlan.concurrents}
                          onChange={(e) => setEditingPlan({ ...editingPlan, concurrents: e.target.value })}
                          className="admin-input"
                        />
                        <div className="flex gap-2">
                          <button onClick={() => handleUpdatePlan(editingPlan)} className="admin-btn">
                            <Check className="w-4 h-4" />
                          </button>
                          <button onClick={() => setEditingPlan(null)} className="p-2 rounded-lg border border-white/10 text-gray-400">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{plan.name}</h3>
                          <p className="text-sm text-gray-500">{plan.price} • {plan.duration} • {plan.concurrents}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => setEditingPlan(plan)} className="p-2 rounded-lg hover:bg-white/10 text-gray-400">
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeletePlan(plan.id)} className="p-2 rounded-lg hover:bg-red-500/20 text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Chat */}
          {activeTab === 'chat' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Live Chat Messages</h2>
              
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {chatMessages.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No messages yet</p>
                ) : (
                  chatMessages.map((msg) => (
                    <div key={msg.id} className={`glass-card rounded-2xl p-4 ${msg.type === 'user' ? 'border-l-4 border-red-500' : ''}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-white">{msg.username}</span>
                        <span className="text-xs text-gray-500">{new Date(msg.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-gray-300">{msg.message}</p>
                      {msg.type === 'user' && (
                        <div className="mt-3 flex gap-2">
                          <input
                            type="text"
                            placeholder="Reply..."
                            className="admin-input flex-1 text-sm"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleReplyToChat(msg.userId, (e.target as HTMLInputElement).value);
                                (e.target as HTMLInputElement).value = '';
                              }
                            }}
                          />
                          <button 
                            onClick={(e) => {
                              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                              handleReplyToChat(msg.userId, input.value);
                              input.value = '';
                            }}
                            className="admin-btn text-sm"
                          >
                            Reply
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Settings */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Settings</h2>
                <button onClick={handleSaveSettings} className="admin-btn flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Save Settings
                </button>
              </div>

              <div className="glass-card rounded-2xl p-6 space-y-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Telegram Bot Token</label>
                  <input
                    type="password"
                    value={settings.telegramBotToken}
                    onChange={(e) => setSettings({ ...settings, telegramBotToken: e.target.value })}
                    placeholder="Enter your Telegram bot token"
                    className="admin-input"
                  />
                  <p className="text-xs text-gray-500 mt-1">Get this from @BotFather on Telegram</p>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Telegram Chat ID</label>
                  <input
                    type="text"
                    value={settings.telegramChatId}
                    onChange={(e) => setSettings({ ...settings, telegramChatId: e.target.value })}
                    placeholder="Enter your Telegram chat ID"
                    className="admin-input"
                  />
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <h4 className="font-medium text-white">Notifications</h4>
                    <p className="text-sm text-gray-500">Receive notifications for new messages</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
                    className={`w-12 h-6 rounded-full transition-colors ${settings.notifications ? 'bg-red-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.notifications ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                  <div>
                    <h4 className="font-medium text-white">Auto Reply</h4>
                    <p className="text-sm text-gray-500">Send automatic replies to new messages</p>
                  </div>
                  <button
                    onClick={() => setSettings({ ...settings, autoReply: !settings.autoReply })}
                    className={`w-12 h-6 rounded-full transition-colors ${settings.autoReply ? 'bg-red-500' : 'bg-gray-600'}`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.autoReply ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
