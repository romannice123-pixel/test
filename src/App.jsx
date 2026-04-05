import React, { useState, useEffect } from 'react';

// --- 自訂 CSS：隱藏捲軸但保留滾動功能 ---
const customStyles = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  /* 確保右側圖片載入時的平滑過渡 */
  .fade-in {
    animation: fadeIn 0.5s ease-in-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// --- 模擬資料 (完全對應截圖風格) ---
const projects = [
  {
    id: 'robinhood',
    title: 'Robinhood Market',
    subtitle: 'Bringing lifestyle to a finance brand through elevated merch',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=150&h=150&fit=crop', // 模擬 icon
    coverImage: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2670&auto=format&fit=crop',
    challenge: "Robinhood democratized finance for all. As they expanded their offerings, they needed a way to translate their digital presence into the physical world, creating a deeper connection with their community through lifestyle merchandise.",
    solution: "We designed a collection that blurs the line between corporate swag and streetwear. By adopting a bold, minimalist visual language, the merchandise serves as an extension of their mission—making finance feel accessible, modern, and deeply integrated into everyday life."
  },
  {
    id: 'nikerun',
    title: 'Nike Run',
    subtitle: 'Making Nike the running brand once again',
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2574&auto=format&fit=crop', // 模擬大黑底白字 Swoosh 感
    challenge: "Nike was the pioneer that brought running from the track to the masses. But as Nike expanded across verticals and challengers gained ground in running, a perception gap emerged in a category the Swoosh once dominated. Our mandate: reclaim Nike's position as the undisputed running leader.",
    solution: "We recharged Nike Run by going back to its roots—harnessing a legacy to fuel the future. The system unifies Nike's global running initiatives under a singular identity: a new RUNSWOOSH logo stands as an unmistakable signal and inspiring rallying cry, supported by declarative typography."
  },
  {
    id: 'kunsthalle',
    title: 'Kunsthalle Basel',
    subtitle: 'Building an institutional brand with an anti-institutional spirit',
    thumbnail: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
    challenge: "Kunsthalle Basel needed a visual identity that reflected its rich history while embracing its reputation for showcasing cutting-edge, provocative contemporary art.",
    solution: "We created a dynamic, typography-led system that feels both authoritative and disruptive. The stark black-and-white palette allows the vibrant artwork to take center stage, while the strict grid system provides a framework that can be endlessly subverted."
  },
  {
    id: 'gemini',
    title: 'Gemini',
    subtitle: 'Ushering in a new era for Google',
    thumbnail: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2674&auto=format&fit=crop',
    challenge: "Google needed a defining identity for its most capable AI model, one that could span across consumer and enterprise products while feeling approachable and revolutionary.",
    solution: "A fluid, adaptive visual system centered around a luminescent spark. The design language avoids traditional 'tech' tropes, leaning instead into magic, intelligence, and human-centric design."
  },
  {
    id: 'masp',
    title: 'MASP',
    subtitle: 'Evolving a modernist icon to meet its global future',
    thumbnail: 'https://images.unsplash.com/photo-1563842159670-3298c4fb25df?w=150&h=150&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop',
    challenge: "The Museu de Arte de São Paulo (MASP) is an architectural masterpiece and a cultural landmark. As it expanded physically and conceptually, the identity needed to reflect this growth.",
    solution: "We expanded upon the iconic visual language originally created by Lina Bo Bardi. The new system is highly structural, utilizing bold red accents and a rigid typographical hierarchy that mirrors the museum's famous floating concrete structure."
  }
];

const newsFeed = [
  {
    id: 1,
    date: '8 April 2026',
    title: 'Felipe Rocha to speak at the 2026 Laus Awards',
    excerpt: 'On Wednesday, April 8, Felipe Rocha will join fellow ADJ jury members to give a talk in which they will share their professional experience and projects they have worked on.',
    image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd19?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: 2,
    date: '9 March 2026',
    title: 'Creative Review | New Beginnings: The Agencies That Are Expanding Globally',
    excerpt: 'Design Principle, Joseph Lebus, speaks with Creative Review about PORTO ROCHA\'s new London Office. "For us, a central focus is how we make the London studio feel like a meaningful hub for the team..."',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: 3,
    date: '10 March 2026',
    title: 'Nathan Fyock to speak at Serifalaris Conference in Spain',
    excerpt: 'Design Director, Nathan Fyock, will be speaking at this year\'s Serifalaris conference in Algorta Spain on Saturday, May 16th. Tickets are on sale now!',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2669&auto=format&fit=crop'
  }
];

export default function App() {
  const [activeProject, setActiveProject] = useState(null); // null 代表首頁 (顯示新聞/所有專案大圖)
  const [currentTime, setCurrentTime] = useState(new Date());

  // 時鐘更新邏輯
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 格式化時間 (對應截圖中的 Sunday, April 5 \n London, 17:24:55)
  const formatDate = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const formatTime = (date) => {
    return date.toTimeString().split(' ')[0]; // 取得 HH:MM:SS
  };

  return (
    <div className="flex h-screen w-full font-sans text-black overflow-hidden bg-[#ececec]">
      <style>{customStyles}</style>

      {/* =========================================
          左側邊欄 (Sidebar)
          ========================================= */}
      <aside className="w-full max-w-[340px] shrink-0 h-full bg-white flex flex-col p-3 z-10 shadow-[2px_0_15px_rgba(0,0,0,0.03)] overflow-hidden">
        
        {/* 頂部控制列 */}
        <div className="flex justify-between items-center px-1 py-2">
          <button 
            onClick={() => setActiveProject(null)}
            className="bg-[#f2f2f2] hover:bg-[#e5e5e5] transition-colors text-xs font-semibold px-4 py-2 rounded-full"
          >
            Show all projects
          </button>
          
          {/* 模擬的開關 (Dark/Light toggle 視覺) */}
          <div className="w-12 h-6 bg-[#f2f2f2] rounded-full p-1 flex items-center cursor-pointer hover:bg-[#e5e5e5]">
            <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
          </div>
        </div>

        {/* Logo 與 時間 */}
        <div className="mt-8 mb-6 flex flex-col items-center justify-center shrink-0">
          <h1 className="text-[17px] font-bold tracking-tight mb-8 cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setActiveProject(null)}>
            STUDIO NAME
          </h1>
          <div className="text-center">
            <p className="text-[22px] leading-tight font-normal">{formatDate(currentTime)}</p>
            <p className="text-[22px] leading-tight font-normal">Taipei, {formatTime(currentTime)}</p>
          </div>
        </div>

        {/* 專案列表區塊 (可滾動) */}
        <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
          
          {/* 關於我們區塊 */}
          <div className="bg-[#f5f5f5] p-5 rounded-[18px] mb-3">
            <h2 className="text-[13px] font-bold mb-1">About us</h2>
            <p className="text-[13px] text-gray-500 leading-snug">
              STUDIO NAME is a global strategy and design agency with offices in Taipei and Tokyo.
            </p>
          </div>

          {/* 專案卡片清單 */}
          <div className="flex flex-col gap-[6px]">
            {projects.map((project) => (
              <div 
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`flex gap-4 p-3 rounded-[18px] cursor-pointer transition-colors ${
                  activeProject?.id === project.id 
                    ? 'bg-black text-white' // 選中狀態 (雖然截圖沒顯示，但加入此功能體驗更好)
                    : 'bg-[#f5f5f5] hover:bg-[#ebebeb] text-black'
                }`}
              >
                <div className="w-[52px] h-[52px] shrink-0 overflow-hidden rounded-xl bg-gray-200">
                  <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className={`text-[14px] font-bold leading-tight mb-1 ${activeProject?.id === project.id ? 'text-white' : 'text-black'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-[12px] leading-snug line-clamp-2 ${activeProject?.id === project.id ? 'text-gray-300' : 'text-gray-500'}`}>
                    {project.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* =========================================
          右側主內容區 (Main Content)
          ========================================= */}
      <main className="flex-1 h-full overflow-y-auto no-scrollbar p-[10px] sm:p-4 bg-[#ececec]">
        
        {/* 狀態 A：首頁 (顯示大圖與新聞 Grid) */}
        {!activeProject && (
          <div className="flex flex-col gap-4 fade-in max-w-[1600px] mx-auto">
            {/* 首圖 (類 MASP 海報區塊) */}
            <div className="w-full aspect-[4/3] lg:aspect-[16/9] rounded-[24px] overflow-hidden relative bg-white">
              <img 
                src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2670&auto=format&fit=crop" 
                alt="Featured Project" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* 新聞/文章 Grid (砌石流排版感覺) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
              {newsFeed.map((news) => (
                <div key={news.id} className="bg-white rounded-[24px] p-6 lg:p-8 cursor-pointer hover:shadow-lg transition-shadow duration-300 flex flex-col gap-6">
                  <div>
                    <span className="text-[13px] text-gray-500 mb-3 block">{news.date}</span>
                    <h3 className="text-[22px] font-medium leading-tight mb-3">
                      {news.title}
                    </h3>
                    <p className="text-[14px] text-gray-500 leading-snug">
                      {news.excerpt}
                    </p>
                  </div>
                  {news.image && (
                    <div className="w-full rounded-[16px] overflow-hidden bg-gray-100 mt-auto">
                      <img src={news.image} alt={news.title} className="w-full h-auto object-cover" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 狀態 B：專案詳細頁 (對應 Nike Run 截圖) */}
        {activeProject && (
          <div className="flex flex-col gap-4 fade-in max-w-[1600px] mx-auto">
            {/* 頂部大圖/影片區塊 */}
            <div className="w-full aspect-[16/9] rounded-[24px] overflow-hidden bg-black flex items-center justify-center relative group">
               <img 
                src={activeProject.coverImage} 
                alt={activeProject.title} 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* 專案敘述雙欄區塊 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 挑戰 (The Challenge) */}
              <div className="bg-white rounded-[24px] p-8 lg:p-12">
                <span className="text-[13px] text-gray-400 block mb-4 font-medium">
                  The challenge
                </span>
                <p className="text-[18px] lg:text-[22px] leading-snug font-medium text-black">
                  {activeProject.challenge}
                </p>
              </div>

              {/* 解決方案 (The Solution) */}
              <div className="bg-white rounded-[24px] p-8 lg:p-12">
                <span className="text-[13px] text-gray-400 block mb-4 font-medium">
                  The Solution
                </span>
                <p className="text-[18px] lg:text-[22px] leading-snug font-medium text-black">
                  {activeProject.solution}
                </p>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}