
import React, { useState } from 'react';
import { ExternalLink, UserRole } from '../types';

interface AppManagerProps {
  appUrl: string;
  setAppUrl: (url: string) => void;
  externalLinks: ExternalLink[];
  onAddLink: (link: ExternalLink) => void;
  onDeleteLink: (id: string) => void;
  isAdmin: boolean;
}

const AppManager: React.FC<AppManagerProps> = ({ appUrl, setAppUrl, externalLinks, onAddLink, onDeleteLink, isAdmin }) => {
  const [isEditingMainUrl, setIsEditingMainUrl] = useState(false);
  const [isAddingLink, setIsAddingLink] = useState(false);
  
  // New Link Form State
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newIcon, setNewIcon] = useState('🌐');

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('คัดลอกลิงก์แล้ว!');
  };

  const handleSaveMainUrl = () => {
    setIsEditingMainUrl(false);
    alert('บันทึก URL ระบบหลักเรียบร้อย');
  };

  const handleAddNewLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newUrl) return;
    
    onAddLink({
      id: `LINK-${Date.now()}`,
      name: newName,
      url: newUrl,
      icon: newIcon,
      category: 'other'
    });
    
    setNewName('');
    setNewUrl('');
    setNewIcon('🌐');
    setIsAddingLink(false);
  };

  const isBlob = window.location.href.startsWith('blob:');

  return (
    <div className="space-y-10 font-prompt animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Infrastructure Management</p>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight">ศูนย์รวมแอปและลิงก์</h2>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsAddingLink(true)}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95"
          >
            + ลงทะเบียนแอปใหม่
          </button>
        )}
      </div>

      {/* Main System Link Section */}
      <div className="bg-gradient-to-br from-[#1E1B4B] to-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-10">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center gap-3">
               <span className="px-3 py-1 bg-indigo-500/20 rounded-full text-[9px] font-black uppercase tracking-widest text-indigo-300 border border-indigo-500/30">Primary System Link</span>
               {isBlob && <span className="px-3 py-1 bg-amber-500 rounded-full text-[9px] font-black uppercase text-white shadow-lg">Temporary Host</span>}
            </div>
            <h3 className="text-3xl font-black">URL ระบบหลัก (Production URL)</h3>
            <p className="text-indigo-200/60 text-sm leading-relaxed">
              ลิงก์นี้ใช้สำหรับเข้าใช้งานระบบ TMC ในภาพรวม หากคุณต้องการนำแอปนี้ไปติดตั้งเป็น PWA หรือ Shortcut บนหน้าจอ ให้ระบุ URL ที่ถูกต้องของเว็บไซต์คุณที่นี่
            </p>
            
            <div className="mt-8 p-6 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 group">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Active Application URL</span>
                {isAdmin && (
                  <button onClick={() => isEditingMainUrl ? handleSaveMainUrl() : setIsEditingMainUrl(true)} className="text-[10px] font-black hover:text-indigo-400 underline uppercase">
                    {isEditingMainUrl ? 'SAVE URL' : 'EDIT URL'}
                  </button>
                )}
              </div>
              {isEditingMainUrl ? (
                <input 
                  type="text" 
                  value={appUrl} 
                  onChange={(e) => setAppUrl(e.target.value)}
                  className="w-full bg-white/10 border border-indigo-500/30 rounded-xl px-5 py-3 outline-none focus:bg-white/20 font-mono text-sm"
                  placeholder="เช่น https://tmc-smart-factory.com"
                />
              ) : (
                <p className="font-mono text-lg font-bold truncate tracking-tight">{appUrl || (isBlob ? '⚠️ ยังไม่ระบุ URL จริง' : window.location.href)}</p>
              )}
            </div>

            <div className="flex gap-4">
               <button 
                onClick={() => handleCopyLink(appUrl || window.location.href)}
                className="flex-1 py-4 bg-white text-indigo-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95"
               >
                 📋 คัดลอกลิงก์ (Copy)
               </button>
               <button 
                onClick={() => window.open(appUrl || window.location.href, '_blank')}
                className="flex-1 py-4 bg-indigo-600 text-white border border-indigo-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all active:scale-95"
               >
                 🚀 เปิดในหน้าต่างใหม่
               </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center opacity-20">
             <div className="text-[180px]">🔗</div>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* External Apps Grid */}
      <div className="space-y-6">
        <h4 className="text-xl font-black text-slate-700 flex items-center gap-3">
           <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
           รายการแอปและทางลัดที่เชื่อมโยงไว้ ({externalLinks.length})
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
           {externalLinks.map(link => (
             <div key={link.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-indigo-50 group-hover:scale-110 transition-all">
                     {link.icon}
                   </div>
                   {isAdmin && (
                     <button 
                      onClick={() => onDeleteLink(link.id)}
                      className="text-slate-300 hover:text-rose-500 transition-colors"
                      title="ลบแอปนี้"
                     >
                       ✕
                     </button>
                   )}
                </div>
                <h5 className="font-black text-slate-800 text-lg mb-1 group-hover:text-indigo-600 transition-colors">{link.name}</h5>
                <p className="text-[10px] font-mono text-slate-400 truncate mb-6">{link.url}</p>
                <div className="flex gap-2">
                   <button 
                    onClick={() => window.open(link.url, '_blank')}
                    className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-lg active:scale-95"
                   >
                     เปิดแอป (Launch)
                   </button>
                   <button 
                    onClick={() => handleCopyLink(link.url)}
                    className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-all"
                    title="คัดลอก URL"
                   >
                     📋
                   </button>
                </div>
             </div>
           ))}

           {externalLinks.length === 0 && (
             <div className="col-span-full py-20 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
                <div className="text-5xl mb-4 opacity-20">📂</div>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">ยังไม่มีการเพิ่มแอปภายนอก</p>
             </div>
           )}
        </div>
      </div>

      {/* Add Link Modal */}
      {isAddingLink && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[150] flex items-center justify-center p-4">
           <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8 bg-[#1E1B4B] text-white">
                 <h3 className="text-xl font-black">ลงทะเบียนแอปใหม่</h3>
                 <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mt-1">Add Shortcut Application</p>
              </div>
              <form onSubmit={handleAddNewLink} className="p-8 space-y-5">
                 <div className="flex gap-4">
                    <div className="w-20">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Icon</label>
                       <select 
                        value={newIcon} 
                        onChange={e => setNewIcon(e.target.value)}
                        className="w-full mt-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xl outline-none"
                       >
                         <option>🌐</option><option>📊</option><option>📑</option><option>🛠️</option>
                         <option>📡</option><option>📹</option><option>📦</option><option>🏭</option>
                       </select>
                    </div>
                    <div className="flex-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">ชื่อแอป</label>
                       <input 
                        type="text" 
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        className="w-full mt-1 px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm outline-none focus:border-indigo-400"
                        placeholder="เช่น Dashboard ชั้น 2"
                       />
                    </div>
                 </div>
                 <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">URL (ลิงก์แอป)</label>
                    <input 
                      type="url" 
                      value={newUrl}
                      onChange={e => setNewUrl(e.target.value)}
                      className="w-full mt-1 px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl font-medium text-xs outline-none focus:border-indigo-400"
                      placeholder="https://..."
                    />
                 </div>
                 <div className="pt-4 flex gap-3">
                    <button type="button" onClick={() => setIsAddingLink(false)} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-xl font-black text-[10px] uppercase">ยกเลิก</button>
                    <button type="submit" className="flex-[2] py-4 bg-indigo-600 text-white rounded-xl font-black text-[10px] uppercase shadow-lg">ลงทะเบียนแอป</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default AppManager;
