import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Award, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { year: '2020', admissionRate: 85, top50: 60 },
  { year: '2021', admissionRate: 88, top50: 65 },
  { year: '2022', admissionRate: 92, top50: 75 },
  { year: '2023', admissionRate: 95, top50: 82 },
  { year: '2024', admissionRate: 98, top50: 90 },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden text-slate-800 font-sans bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0 flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/30">
                Z
              </div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900">智途留学</span>
            </motion.div>
            
            <div className="hidden md:flex space-x-8 items-center">
              {['主页', '方案咨询', '服务内容', '师资力量'].map((item, index) => (
                <motion.a 
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  href="#" 
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                </motion.a>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden md:flex"
            >
              <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors shadow-md hover:shadow-xl hover:-translate-y-0.5 transform duration-200">
                联系我们
              </button>
            </motion.div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                {['主页', '方案咨询', '服务内容', '师资力量'].map((item) => (
                  <a key={item} href="#" className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition">
                    {item}
                  </a>
                ))}
                <button className="w-full mt-4 bg-blue-600 text-white px-5 py-3 rounded-xl text-base font-semibold shadow-md">
                  联系我们
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-50 blur-3xl mix-blend-multiply animate-blob"></div>
        <div className="absolute top-40 left-0 -ml-20 w-72 h-72 rounded-full bg-purple-50 blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-8 border border-blue-100 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              专注就业导向的留学规划
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
          >
            开启您的全球视野<br className="hidden md:block"/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-600">成就非凡的未来</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed"
          >
            为您的留学和未来的职业发展，提供全流程、高透明度、1V1定制化的精英陪伴服务。拒绝流水线，让每一次申请都成为通向梦想的坚实阶梯。
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="group bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 hover:-translate-y-1">
              获取专属方案
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center hover:-translate-y-1">
              了解师资团队
            </button>
          </motion.div>
        </div>
      </section>

      {/* Interactive Data Visualization Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400"
            >
              用数据证明实力
            </motion.h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              过去五年，我们帮助数百名学子斩获世界名校Offer，Top 50名校录取率持续攀升。这不仅仅是数字，更是我们实力的最佳佐证。
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Chart */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 p-6 md:p-8 rounded-3xl border border-slate-700 backdrop-blur-sm shadow-2xl"
            >
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="text-blue-400 w-6 h-6" />
                历年录取率趋势 (%)
              </h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="year" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', color: '#f8fafc' }}
                      itemStyle={{ color: '#e2e8f0' }}
                    />
                    <Line type="monotone" dataKey="admissionRate" name="整体录取率" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#1e293b' }} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="top50" name="Top 50名校率" stroke="#a855f7" strokeWidth={4} dot={{ r: 6, fill: '#a855f7', strokeWidth: 2, stroke: '#1e293b' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { label: '累计服务学员', value: '1,200+', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                { label: 'QS50 录取率', value: '90%', icon: Award, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                { label: '平均薪资涨幅', value: '45%', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                { label: '文书原创率', value: '100%', icon: ShieldCheck, color: 'text-rose-400', bg: 'bg-rose-400/10' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:bg-slate-800/70 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-slate-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-slate-900 mb-6"
            >
              为什么选择智途？
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-600 leading-relaxed"
            >
              由资深留学机构前教师与QS50名校留学生组成的名师团队，以极低价格提供利于就业的留学方案。我们坚持主动对接、主动跟进、主动提醒，无需学生和家长费心。
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: '资深名师团队',
                desc: '团队由多位资深的留学机构前教师与QS50名校留学生组成。我们不仅懂如何申请顶尖学校，更深入了解海外真实求职需求，拒绝流水线作业。',
                icon: Award,
                color: 'text-blue-600',
                bg: 'bg-blue-50',
                border: 'group-hover:border-blue-200'
              },
              {
                title: '全流程保姆式服务',
                desc: '从文书简历撰写到背景提升，从选校策略到职业规划，提供一站式全流程跟随服务。彻底解决你的所有痛点，透明化进度，比传统中介更贴心。',
                icon: ShieldCheck,
                color: 'text-purple-600',
                bg: 'bg-purple-50',
                border: 'group-hover:border-purple-200'
              },
              {
                title: '以就业为导向',
                desc: '打破传统留学信息差，从入学第一天起为您规划当地求职与归国就业双重路线。提供精准内推资源与面试辅导，让留学投资获得最高回报。',
                icon: TrendingUp,
                color: 'text-indigo-600',
                bg: 'bg-indigo-50',
                border: 'group-hover:border-indigo-200'
              }
            ].map((feature, idx) => (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className={`group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden ${feature.border}`}
              >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                  <feature.icon className="w-32 h-32" />
                </div>
                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed relative z-10">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-slate-400 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4 opacity-80">
            Z
          </div>
          <p className="text-sm">© 2026 智途留学. 保留所有权利。</p>
        </div>
      </footer>
    </div>
  );
}

export default App;