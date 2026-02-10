import React from 'react';
import { 
  ExternalLink, 
  Database, 
  Image, 
  Globe, 
  Cpu, 
  Terminal,
  Monitor,
  Server,
  LayoutDashboard,
  Activity
} from 'lucide-react';

// 简化的服务接口
interface Service {
  id: string;
  name: string;
  url: string;
  category: string;
  description?: string;
}

// 服务列表配置
const SERVICES: Service[] = [
  { 
    id: 'esxi-host', 
    name: 'ESXI Hypervisor', 
    url: 'https://192.168.50.125', 
    category: 'Development',
    description: 'VMware 虚拟化平台'
  },
  { 
    id: 'synology-nas', 
    name: '群晖 NAS', 
    url: 'http://192.168.50.235:5000', 
    category: 'Storage',
    description: '网络存储服务器'
  },
  { 
    id: 'guacamole-gw', 
    name: 'Guacamole Gateway', 
    url: 'http://192.168.50.235:8080/guacamole', 
    category: 'Network',
    description: '远程桌面网关'
  },
  { 
    id: 'photoprism', 
    name: 'PhotoPrism Photo', 
    url: 'http://192.168.50.235:2342', 
    category: 'Media',
    description: '照片管理系统'
  },
  { 
    id: 'openclaw-dash', 
    name: 'Openclaw Dashboard', 
    url: 'http://192.168.50.227:18789', 
    category: 'Network',
    description: '网络监控面板'
  },
  { 
    id: 'win11-rdp', 
    name: 'Win 11 RDP Host', 
    url: 'http://192.168.50.108:3389', 
    category: 'Development',
    description: 'Windows 开发环境'
  },
  { 
    id: 'ubuntu-srv', 
    name: 'Ubuntu RDP/Server', 
    url: 'http://192.168.50.227:22', 
    category: 'Development',
    description: 'Linux 服务器'
  }
];

// 图标映射
function getCategoryIcon(serviceName: string) {
  const name = serviceName.toLowerCase();
  if (name.includes('esxi') || name.includes('hypervisor')) return <Cpu className="w-10 h-10 text-indigo-400" />;
  if (name.includes('nas') || name.includes('synology')) return <Database className="w-10 h-10 text-emerald-400" />;
  if (name.includes('photo') || name.includes('media')) return <Image className="w-10 h-10 text-purple-400" />;
  if (name.includes('gateway') || name.includes('guacamole')) return <Globe className="w-10 h-10 text-cyan-400" />;
  if (name.includes('ubuntu') || name.includes('server')) return <Server className="w-10 h-10 text-orange-400" />;
  if (name.includes('rdp') || name.includes('win')) return <Monitor className="w-10 h-10 text-blue-400" />;
  if (name.includes('openclaw') || name.includes('dashboard')) return <Activity className="w-10 h-10 text-pink-400" />;
  return <Terminal className="w-10 h-10 text-slate-400" />;
}

// 获取分类颜色
function getCategoryColor(category: string) {
  switch (category) {
    case 'Storage': return 'from-emerald-500/20 to-green-500/20';
    case 'Media': return 'from-purple-500/20 to-pink-500/20';
    case 'Network': return 'from-cyan-500/20 to-blue-500/20';
    case 'Development': return 'from-indigo-500/20 to-violet-500/20';
    default: return 'from-slate-500/20 to-gray-500/20';
  }
}

interface ServiceCardProps {
  service: Service;
  icon: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, icon }) => {
  return (
    <a
      href={service.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative p-8 rounded-[2.5rem] transition-all duration-500 overflow-hidden
        bg-white/[0.03] backdrop-blur-2xl border border-white/10 
        hover:border-white/25 hover:scale-[1.02] active:scale-[0.98]
        shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] 
        hover:shadow-[0_12px_48px_0_rgba(31,38,135,0.6)]
        cursor-pointer"
    >
      {/* 背景渐变光晕 */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(service.category)} 
        opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
      
      {/* 动态光晕效果 */}
      <div className="absolute -right-12 -top-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-[100px] 
        transition-all duration-1000 group-hover:bg-indigo-500/20 group-hover:blur-[120px]"></div>
      <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-emerald-500/5 rounded-full blur-[80px] 
        group-hover:blur-[100px] transition-all duration-1000"></div>

      {/* 内容区域 */}
      <div className="relative z-10">
        {/* 图标和分类标签 */}
        <div className="flex justify-between items-start mb-8">
          <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 
            shadow-[inset_0_2px_4px_rgba(255,255,255,0.05)] 
            transition-all duration-500 group-hover:scale-110 group-hover:bg-white/[0.08] 
            backdrop-blur-sm">
            {icon}
          </div>
          <div className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-sm">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
              {service.category}
            </span>
          </div>
        </div>

        {/* 服务信息 */}
        <div className="mb-6">
          <h3 className="text-2xl font-black text-white mb-2 tracking-tight 
            group-hover:text-indigo-300 transition-colors duration-300">
            {service.name}
          </h3>
          {service.description && (
            <p className="text-sm text-slate-400 mb-3 font-medium">
              {service.description}
            </p>
          )}
          <p className="text-[11px] text-slate-500 font-mono uppercase tracking-wider truncate">
            {service.url}
          </p>
        </div>

        {/* 访问按钮 */}
        <div className="flex items-center justify-end pt-6 border-t border-white/[0.05]">
          <div className="flex items-center gap-3 text-[12px] font-black text-indigo-400 
            uppercase tracking-widest transition-all duration-300
            group-hover:text-indigo-300 group-hover:gap-4">
            Open Service
            <ExternalLink className="w-5 h-5 transition-transform duration-300 
              group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>

      {/* Hover 边框高光效果 */}
      <div className="absolute inset-0 rounded-[2.5rem] opacity-0 group-hover:opacity-100 
        transition-opacity duration-500 pointer-events-none
        bg-gradient-to-br from-white/[0.05] via-transparent to-transparent"></div>
    </a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 
      relative overflow-hidden">
      {/* 背景装饰 - 多层光晕 */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/20 
          rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-purple-600/15 
          rounded-full blur-[160px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-cyan-600/10 
          rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* 网格背景 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}>
      </div>

      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-40 backdrop-blur-3xl bg-white/[0.02] 
        border-b border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 
              rounded-[1.5rem] backdrop-blur-sm border border-white/10 
              shadow-[0_8px_24px_rgba(99,102,241,0.3)]">
              <LayoutDashboard className="w-8 h-8 text-indigo-300" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-[-0.05em] text-white uppercase italic 
                drop-shadow-[0_2px_8px_rgba(255,255,255,0.1)]">
                Home Service Hub
              </h1>
              <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.3em] 
                opacity-80 mt-1">
                Internal Network Services
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-8 py-12 relative z-10">
        {/* 页面标题 */}
        <div className="mb-12">
          <div className="flex items-end justify-between mb-4">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-white flex items-center gap-4 
                tracking-[-0.05em] uppercase drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
                Quick Access
              </h2>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-widest opacity-60">
                Click any card to open the service
              </p>
            </div>
            <div className="px-6 py-3 rounded-2xl bg-indigo-500/10 text-indigo-400 
              text-sm font-black uppercase tracking-[0.2em] border border-indigo-500/20 
              backdrop-blur-sm shadow-[0_4px_12px_rgba(99,102,241,0.2)]">
              {SERVICES.length} Services
            </div>
          </div>
        </div>

        {/* 服务卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map(service => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              icon={getCategoryIcon(service.name)} 
            />
          ))}
        </div>

        {/* 底部说明 */}
        <div className="mt-16 p-8 rounded-[2.5rem] bg-white/[0.02] backdrop-blur-xl 
          border border-white/5 shadow-[0_12px_40px_0_rgba(0,0,0,0.4)]">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-indigo-500/10 rounded-2xl">
              <Terminal className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white mb-2 uppercase tracking-tight">
                Network Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">
                    Network Subnet
                  </span>
                  <span className="text-sm text-emerald-400 font-mono font-bold">
                    192.168.50.0/24
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">
                    Total Services
                  </span>
                  <span className="text-sm text-indigo-400 font-mono font-bold">
                    {SERVICES.length} Active
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em]">
                    Access Type
                  </span>
                  <span className="text-sm text-purple-400 font-mono font-bold uppercase">
                    Direct Link
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 底部浮动标签 */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 px-8 py-4 
        bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[2rem] 
        shadow-[0_20px_60px_0_rgba(0,0,0,0.5)] z-50">
        <div className="flex items-center gap-6">
          <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_12px_currentColor]"></div>
          <span className="text-xs font-black text-white uppercase tracking-[0.4em] italic 
            drop-shadow-lg">
            Service Hub Ready
          </span>
        </div>
      </div>

      {/* 自定义滚动条样式 */}
      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(99, 102, 241, 0.3);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.5);
        }
      `}</style>
    </div>
  );
}
