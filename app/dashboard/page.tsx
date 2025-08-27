"use client"
import { useState, useEffect } from 'react';
import { Crown, Coins, Trophy, Users, TrendingUp, Plus, Instagram, Flame, Star, Heart, Zap, ArrowRight, Play, BarChart3, Eye, Share2, Vote, Calendar, Clock } from 'lucide-react';

export default function FamosaDashboard() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [userTokens, setUserTokens] = useState(3);

  useEffect(() => {
    const handleMouseMove = (e : MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const dashboardSections = [
    {
      title: "My Battles",
      description: "View and manage your created battles",
      href: "/dashboard/battles",
      buttonText: "View Battles",
      count: "8 active",
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/10 to-pink-500/10",
      borderColor: "border-purple-500/20"
    },
    {
      title: "Battle Tokens",
      description: "Purchase tokens to create new battles",
      href: "/dashboard/tokens",
      buttonText: "Buy Tokens",
      count: `${userTokens} available`,
      icon: Coins,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-500/10 to-orange-500/10",
      borderColor: "border-yellow-500/20"
    },
    {
      title: "Analytics",
      description: "Track your battle performance and votes",
      href: "/dashboard/analytics",
      buttonText: "View Stats",
      count: "24.5K views",
      icon: BarChart3,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/10 to-cyan-500/10",
      borderColor: "border-blue-500/20"
    }
  ];

  const recentBattles = [
    {
      id: 1,
      title: "@itsashish vs @itsrohit",
      status: "active",
      votes: 1247,
      views: 5821,
      timeLeft: "2d 14h",
      winner: "red",
      redVotes: 789,
      blueVotes: 458
    },
    {
      id: 2,
      title: "@sarah_fitness vs @yoga_queen",
      status: "active",
      votes: 892,
      views: 3241,
      timeLeft: "1d 8h",
      winner: "blue",
      redVotes: 312,
      blueVotes: 580
    },
    {
      id: 3,
      title: "@foodie_raj vs @chef_priya",
      status: "completed",
      votes: 2103,
      views: 8764,
      timeLeft: "Ended",
      winner: "red",
      redVotes: 1205,
      blueVotes: 898
    },
    {
      id: 4,
      title: "@travel_nomad vs @adventure_seeker",
      status: "active",
      votes: 456,
      views: 1832,
      timeLeft: "3d 2h",
      winner: "tied",
      redVotes: 228,
      blueVotes: 228
    }
  ];

  const quickActions = [
    {
      title: "Create New Battle",
      description: "Start an epic Instagram showdown",
      icon: Plus,
      color: "from-purple-600 to-pink-600",
      href: "/dashboard/create-battle"
    },
    {
      title: "Browse Battles",
      description: "Explore active community battles",
      icon: Eye,
      color: "from-blue-600 to-cyan-600",
      href: "/dashboard/browse"
    },
    {
      title: "Buy Tokens",
      description: "Get more battle tokens (₹50 each)",
      icon: Coins,
      color: "from-yellow-600 to-orange-600",
      href: "/dashboard/tokens"
    }
  ];

  return (
    <div className="min-h-screen  bg-black text-white overflow-hidden relative">
      {/* Dynamic gradient background */}
      <div 
        className="fixed inset-0 opacity-30 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, 
            rgba(147, 51, 234, 0.15), 
            rgba(219, 39, 119, 0.1), 
            transparent 40%)`
        }}
      />

      {/* Floating elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 animate-float">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <Instagram className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce-slow">
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-red-500 rounded-xl flex items-center justify-center shadow-xl">
            <Flame className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-1/2 left-10 animate-pulse">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl">
            <Trophy className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 bg-black/80 backdrop-blur-2xl border-b border-white/10  top-0">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white">Dashboard</h1>
                <p className="text-gray-400">Welcome back, Battle Creator!</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl px-4 py-2 flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="font-bold text-yellow-400">{userTokens} Tokens</span>
              </div>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105">
                Create Battle
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {dashboardSections.map((section, index) => (
            <div key={index} className={`bg-gradient-to-br ${section.bgColor} backdrop-blur-xl rounded-3xl p-6 border ${section.borderColor} hover:border-white/30 transition-all group cursor-pointer transform hover:scale-105`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`w-14 h-14 bg-gradient-to-r ${section.color} rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                  <section.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-white">{section.count.split(' ')[0]}</div>
                  <div className="text-sm text-gray-400">{section.count.split(' ').slice(1).join(' ')}</div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">{section.title}</h3>
              <p className="text-gray-300 mb-6 text-sm">{section.description}</p>
              
              <button className={`w-full bg-gradient-to-r ${section.color} py-3 rounded-xl font-bold text-white hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:gap-3`}>
                {section.buttonText}
                <ArrowRight className="w-4 h-4 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Recent Battles */}
        <div className="bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10 mb-8">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Recent Battles</h2>
                <p className="text-gray-400">Your latest Instagram showdowns</p>
              </div>
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl font-medium transition-all">
                View All
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {recentBattles.map((battle) => (
                <div key={battle.id} className="bg-gradient-to-r from-gray-900/80 to-black/80 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${battle.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                      <h3 className="text-lg font-bold text-white">{battle.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${battle.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {battle.status.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Vote className="w-4 h-4" />
                        <span>{battle.votes.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{battle.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{battle.timeLeft}</span>
                      </div>
                    </div>
                  </div>

                  {/* Battle Progress */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    {/* Red Team */}
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-xl p-4 border border-red-500/30">
                        <div className="text-2xl font-black text-red-400 mb-1">{battle.redVotes}</div>
                        <div className="text-red-300 text-sm font-medium">RED VOTES</div>
                      </div>
                    </div>

                    {/* VS */}
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-bold text-sm mb-2">
                        VS
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${battle.winner === 'red' ? 'bg-gradient-to-r from-red-500 to-pink-500' : battle.winner === 'blue' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-gradient-to-r from-purple-500 to-pink-500'}`}
                          style={{ width: `${(battle.redVotes / battle.votes) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Blue Team */}
                    <div className="text-center">
                      <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
                        <div className="text-2xl font-black text-blue-400 mb-1">{battle.blueVotes}</div>
                        <div className="text-blue-300 text-sm font-medium">BLUE VOTES</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-4">
                      <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2">
                        <Share2 className="w-4 h-4" />
                        Share
                      </button>
                      <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" />
                        Analytics
                      </button>
                    </div>
                    
                    {battle.status === 'active' && (
                      <button className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 rounded-lg text-sm font-bold hover:from-green-700 hover:to-emerald-700 transition-all">
                        Manage
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-black/60 backdrop-blur-xl rounded-3xl border border-white/10">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold text-white mb-1">Quick Actions</h2>
            <p className="text-gray-400">Get started with your next battle</p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <button key={index} className={`group bg-gradient-to-br ${action.color}/10 border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all transform hover:scale-105 text-left`}>
                  <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xl`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                    {action.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{action.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite 1s;
        }
      `}</style>
    </div>
  );
}