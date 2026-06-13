
import React, { useState } from 'react';
import { 
  Play,
  Users,
  BrainCircuit,
  Layout,
  MessageSquareQuote,
  Camera,
  Rocket,
  Type,
  Video,
  Eye,
  Plus,
  BarChart3,
  MoreHorizontal,
  ShoppingBag
} from 'lucide-react';
import { AppView } from '../types';

const toolsList: { id: string; title: string; category: string; status: string; icon: any; color: string; bg: string; viewId: AppView }[] = [
  { id: '01', title: 'Strategi Iklan AI', category: 'Planning', status: 'Updated', icon: BrainCircuit, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'strategist' },
  { id: '02', title: 'Pembuat Landing Page', category: 'Web Design', status: 'Popular', icon: Layout, color: 'text-teal-400', bg: 'bg-teal-500/10', viewId: 'landing' },
  { id: '03', title: 'Generator Testimoni', category: 'Text Generation', status: 'Active', icon: MessageSquareQuote, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'testimonial' },
  { id: '04', title: 'Foto Produk Estetik', category: 'Image Generation', status: 'Pro', icon: Camera, color: 'text-amber-200', bg: 'bg-amber-500/10', viewId: 'product_photo' },
  { id: '05', title: 'Pembuat Gambar Iklan', category: 'Image & Copy', status: 'Updated', icon: Rocket, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'content' },
  { id: '06', title: 'Penulis Konten AI', category: 'Text Generation', status: 'Popular', icon: Type, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'copywriter' },
  { id: '07', title: 'Desain Visi Sinematik', category: 'Image Analysis', status: 'New', icon: Eye, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'vision' },
  { id: '08', title: 'Pusat Konten UGC', category: 'Video Generation', status: 'Trending', icon: Users, color: 'text-teal-400', bg: 'bg-teal-500/10', viewId: 'ugc' },
  { id: '09', title: 'Pusat Affiliate', category: 'Affiliate Marketing', status: 'New', icon: ShoppingBag, color: 'text-amber-400', bg: 'bg-amber-500/10', viewId: 'affiliate' },
];

const recentList: { title: string; subtitle: string; time: string; icon: any; color: string; bg: string; viewId: AppView }[] = [
  { title: 'Viral Hook...', subtitle: 'Copywriter', time: '4 min ago', icon: Type, color: 'text-orange-400', bg: 'bg-orange-500/10', viewId: 'copywriter' },
  { title: 'Coffee A...', subtitle: 'Content Forge', time: '20 min ago', icon: Eye, color: 'text-orange-400', bg: 'bg-orange-500/10', viewId: 'content' },
  { title: 'Q1 Perform...', subtitle: 'Ad Analyzer', time: '2 hr ago', icon: BarChart3, color: 'text-purple-400', bg: 'bg-purple-500/10', viewId: 'analytics' },
  { title: 'UGC Storyb...', subtitle: 'UGC Hub', time: '3 hr ago', icon: Users, color: 'text-rose-400', bg: 'bg-rose-500/10', viewId: 'ugc' },
];

const DashboardView: React.FC<{ onNavigate: (view: AppView) => void }> = ({ onNavigate }) => {
  const [showTrendingMenu, setShowTrendingMenu] = useState(false);

  return (
    <div className="flex flex-col xl:flex-row gap-8 animate-in fade-in duration-700 h-full">
      
      {/* Left Column (Main Content) */}
      <div className="flex-1 min-w-0 flex flex-col gap-8">
        
        {/* Header Titles */}
        <div className="flex items-end justify-between relative">
          <div>
            <p className="text-slate-400 text-sm mb-1 font-medium">What's hot</p>
            <h1 className="text-4xl font-bold text-white tracking-tight">Trending</h1>
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowTrendingMenu(!showTrendingMenu)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
            {showTrendingMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl overflow-hidden z-50">
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors" onClick={() => setShowTrendingMenu(false)}>Refresh Trends</button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors" onClick={() => setShowTrendingMenu(false)}>Customize View</button>
                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors" onClick={() => setShowTrendingMenu(false)}>Share Dashboard</button>
              </div>
            )}
          </div>
        </div>

        {/* Trending Banner */}
        <div className="relative rounded-[2rem] p-8 sm:p-10 overflow-hidden shadow-2xl bg-gradient-to-br from-[#1B3022] via-[#2D4F36] to-[#FFBF00]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,191,0,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="relative z-10 flex flex-col h-full justify-between min-h-[240px]">
            <div>
              <p className="text-amber-500 text-xs font-black uppercase tracking-[0.2em] mb-4 drop-shadow-md">
                WARSI AI - WARUNG UPGRADE, BISNIS MELESAT
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#F5E6CA] leading-[1.1] max-w-2xl tracking-tighter drop-shadow-lg uppercase">
                Gak Pake Boncos,<br />Gaspol Cuan Lo!
              </h2>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mt-8 gap-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => onNavigate('strategist')}
                  className="bg-[#FFBF00] text-[#1B3022] hover:bg-amber-400 px-6 py-3 rounded-full font-black flex items-center gap-2 transition-all shadow-xl shadow-black/20 uppercase text-xs tracking-widest"
                >
                  <Play className="w-4 h-4 fill-[#1B3022]" />
                  Mulai Sekarang
                </button>
                <button 
                  onClick={() => window.open('https://warsi.ai', '_blank')}
                  className="bg-white/5 backdrop-blur-md border border-white/20 hover:bg-white/10 text-[#F5E6CA] px-6 py-3 rounded-full font-bold transition-all text-sm"
                >
                  Join Komunitas
                </button>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-[10px] uppercase tracking-widest mb-1 font-bold">Sobat Warsi Aktif</p>
                <div className="flex items-center gap-2 text-amber-500 font-black text-2xl drop-shadow-md">
                  <Users className="w-5 h-5" />
                  124.582
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Tools Section */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">AI Tools</h2>
            <button className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">Show all</button>
          </div>

          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex-1 shadow-2xl">
            <div className="overflow-x-auto h-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest w-16">#</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">TITLE</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">CATEGORY</th>
                    <th className="py-4 px-6 text-xs font-bold text-slate-400 uppercase tracking-widest">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {toolsList.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <tr 
                        key={tool.id} 
                        onClick={() => onNavigate(tool.viewId)}
                        className="group hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <td className="py-4 px-6 text-sm font-medium text-slate-500">{tool.id}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl ${tool.bg} flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-110 transition-transform`}>
                              <Icon className={`w-5 h-5 ${tool.color}`} />
                            </div>
                            <span className="font-bold text-slate-200 group-hover:text-white transition-colors">{tool.title}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm font-medium text-slate-400">{tool.category}</td>
                        <td className="py-4 px-6">
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/5 text-slate-300 border border-white/10 group-hover:bg-white/10 transition-colors">
                            {tool.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* Right Column (Sidebar) */}
      <div className="w-full xl:w-80 shrink-0 flex flex-col gap-8 xl:border-l xl:border-white/5 xl:pl-8">
        
        {/* Tags */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white tracking-tight">Tags</h3>
            <button className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Copywriting', 'Video Ads', 'Analytics', 'UGC', 'Design', 'Marketing', 'SEO'].map(tag => (
              <button 
                key={tag}
                className="px-4 py-2 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-xl text-slate-300 text-xs font-medium hover:bg-white/10 hover:text-white transition-all hover:scale-105 shadow-lg"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Recent */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white tracking-tight">Recent</h3>
            <button className="text-xs font-medium text-purple-400 hover:text-purple-300 transition-colors">See all</button>
          </div>
          
          <div className="flex flex-col gap-3">
            {recentList.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  onClick={() => onNavigate(item.viewId)}
                  className="flex items-center gap-4 p-3 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer group hover:scale-[1.02] shadow-lg"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center shrink-0 border border-white/5 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-200 group-hover:text-white truncate transition-colors">{item.title}</h4>
                    <p className="text-xs font-medium text-slate-500 truncate">{item.subtitle}</p>
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 whitespace-nowrap">{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Promo Card */}
        <div 
          className="relative rounded-3xl overflow-hidden h-48 mt-auto group cursor-pointer"
          onClick={() => onNavigate('studio_ai')}
        >
          {/* Abstract Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1B3022] via-[#2D4F36] to-[#FFBF00] opacity-90 group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_50%)] mix-blend-overlay" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.3),transparent_50%)]" />
          
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl font-black text-[#F5E6CA] leading-tight mb-1 drop-shadow-md">StudioAI<br/>Orchestrator</h3>
                <p className="text-xs font-bold text-amber-500 uppercase tracking-widest drop-shadow-md">All-in-one AI Hub</p>
              </div>
              <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors shrink-0 border border-white/20 shadow-xl group-hover:rotate-90 duration-300">
                <Plus className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default DashboardView;
