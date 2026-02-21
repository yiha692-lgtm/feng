/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Zap, 
  Briefcase, 
  FolderKanban, 
  ExternalLink, 
  Github, 
  Twitter, 
  Mail,
  ChevronRight,
  Code2,
  Palette,
  Layers,
  Terminal,
  TrendingUp,
  Users,
  BookOpen,
  Target,
  X
} from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    title: "简知科技知识付费私域激活",
    category: "知识付费 / 银发赛道",
    image: "https://picsum.photos/seed/case1/800/600",
    stats: "GMV 突破 2000 万 | 毛利率达 30% | 人均产值增长 60%",
    description: "针对中老年兴趣赛道（瑜伽/养生/财商）知识付费业务，解决公域流量不稳定、私域过度营销、团队人效低等痛点。",
    details: [
      "重构流量链路：从公域泛投转向私域培育，搭建公域投放、企微承接、私域经营、APP转化闭环。",
      "重塑团队架构：搭建策略中台+用户转化组，明确用户分层、内容运营、转化策略分工。",
      "盘活运营场景：打造内容矩阵+节点活动，如423阅读节“VIP买1送5”活动。",
      "数据驱动调优：建立ROI分层监测看板，对低ROI渠道停投/测试，高ROI渠道放量，如钱米项目私域ROI稳定 140%+。",
      "分层运营：构建用户周期下的分层运营，新用户开营赠书引流，老用户分销裂变。"
    ]
  },
  {
    id: 2,
    title: "家乐福中国私域数字化转型",
    category: "零售 / 电商行业",
    image: "https://picsum.photos/seed/case2/800/600",
    stats: "沉淀私域用户 1734.7 万 | 单月 GMV 峰值 2.11 亿元",
    description: "打通全国线上线下 233 家零售场景，解决门店私域流量分散、会员运营低效、全域协同不足的问题。",
    details: [
      "全域私域诊断：梳理 37 个线上线下触点，明确“门店流量私有化+会员分层运营+小程序商城转化”路径。",
      "体系搭建：搭建“会员等级体系 + 活动营销矩阵”，设计“轻会员注册 - 核券转化 - 复购裂变”闭环。",
      "专项陪跑：组建专项陪跑团队，每周输出数据复盘报告，优化导购触达SOP与商品组品策略。",
      "全域经营：成功打通“门店-社群-商城”全域经营链路，年货节全券转化率峰值76%。"
    ]
  },
  {
    id: 3,
    title: "维达集团双品牌私域电商体系",
    category: "快消行业",
    image: "https://picsum.photos/seed/case3/800/600",
    stats: "3个月起盘用户 10.7 万 | 首发转化率提升 30%",
    description: "从 0 到 1 搭建私域体系，解决公域获客成本高、新品发布触达弱、老客复购率低的问题。",
    details: [
      "链路设计：设计“公众号+企微+社群+包裹卡+小程序”五维私域链路，制定差异化标签体系。",
      "分层运营：优化包裹卡利益点，配套社群日常种草与大促节点（618、双11）专属活动。",
      "赋能团队：输出《私域运营SOP手册》，带教维达内部团队掌握用户分层、内容运营、数据复盘能力。",
      "成果转化：包裹卡导粉率稳定12.5%，单用户ARPU值68.7元，新品首发转化率提升30%。"
    ]
  },
  {
    id: 4,
    title: "辛巴 IP 私域增长体系搭建",
    category: "直播电商私域",
    image: "https://picsum.photos/seed/case4/800/600",
    stats: "粉丝增粉超 100 万 | 618 返场单场 GMV 破千万",
    description: "补充微信私域作为“第二增长曲线”，解决公域流量依赖、粉丝粘性低、变现场景单一的问题。",
    details: [
      "流量运营：策划多触点流量运营，通过快手直播间引导、粉丝群导流、广告加粉等方式沉淀至企微与社群。",
      "人设体系：搭建IP人设+会员福利私域运营体系，设计私域人设IP，配套宠粉活动与专属秒杀。",
      "团队组建：协助组建私域团队，输出《社群运营 SOP》《用户分层触达话术》等，提供3个月陪跑。",
      "闭环打造：成功为IP类客户打造“公域引流-私域留存-复购变现”的闭环，复购率较公域提升50%。"
    ]
  }
];

const EXPERIENCES = [
  {
    id: 1,
    year: "2023.11 - 至今",
    role: "创始人 / 个人创业",
    company: "知晓科技",
    description: "主要提供企业私域咨询及运营服务，助力企业实现从0-1起盘到1-N增长。",
    highlights: [
      "企业运营陪跑：主导高净值客户（覆盖快消、零售、教育等10+行业）私域全案项目，如协同奔驰南京4S店KOS项目增长120%。",
      "企业内训服务：设计多门私域体系课程《私域电商四步法》《私域组织领导力》等，赋能企业主和运营操盘手。",
      "个人自媒体矩阵：运营“知晓运营思维”等账号，累计全网阅读量超100W+，担任腾讯云、三节课合作讲师。",
      "知识产品打造：原创私域运营小绿书（纸质书+知识库）超50万字，全网销售超1000份。"
    ]
  },
  {
    id: 2,
    year: "2022.09 - 2023.10",
    role: "运营总监",
    company: "简知科技",
    description: "全面负责私域、新媒体、平台APP三大团队的战略规划与管理。",
    highlights: [
      "统筹业务联动：搭建私域策略中台+用户转化组架构，推动团队人均月度产值从6.6万提升至10.6万，增长60%。",
      "创新运营策略：主导探索私域后端、小红书内容获客等新抓手，年度破千万级部门营收，核心指标达成率70%+。"
    ]
  },
  {
    id: 3,
    year: "2013.11 - 2022.08",
    role: "大客户运营总监",
    company: "博拉网络",
    description: "负责头部客户项目的全周期统筹与定制化全案运营。",
    highlights: [
      "头部项目统筹：主导家乐福中国、维达集团、微众银行、快手辛巴IP等标杆项目，覆盖需求诊断到执行复盘全流程。",
      "定制全案运营：带领团队从需求接触到业务策略提案，为客户提供完整的私域全案服务。",
      "体系优化策略：建立用户增长、复购率等核心指标监测体系，定期复盘并调整策略（如优化维达商品组品）。"
    ]
  },
  {
    id: 4,
    year: "2011.07 - 2013.10",
    role: "运营专员 (管培生)",
    company: "中国外运 (广东)",
    description: "作为管培生进入中国外运广东分公司，负责国内航运航线日常运营。",
    highlights: [
      "航线日常运营：统筹国内航运航线日常运营，保障航线及货运调度流程顺畅。",
      "流程优化：优化客户订单响应流程，提升船舶货运周转效率，确保客户服务质量。"
    ]
  }
];

const SectionHeader = ({ number, title }: { number: string; title: string }) => (
  <div className="flex items-baseline gap-4 mb-12">
    <span className="text-neon-green font-display text-5xl md:text-7xl opacity-20">{number}</span>
    <h2 className="text-3xl md:text-5xl uppercase tracking-tighter">{title}</h2>
    <div className="h-px flex-1 bg-neon-green/20 ml-4"></div>
  </div>
);

const SkillCard = ({ icon: Icon, title, description, level }: { icon: any; title: string; description: string; level: number }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="neon-border bg-card-bg p-6 rounded-xl group transition-all duration-300"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-neon-green/10 rounded-lg text-neon-green group-hover:bg-neon-green group-hover:text-black transition-colors">
        <Icon size={24} />
      </div>
      <span className="text-neon-green font-mono text-sm">{level}%</span>
    </div>
    <h3 className="text-xl mb-2 group-hover:text-neon-green transition-colors">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-neon-green"
      />
    </div>
  </motion.div>
);

const ExperienceItem: React.FC<{ experience: Experience; onClick: () => void }> = ({ experience, onClick }) => (
  <div 
    onClick={onClick}
    className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 md:gap-12 py-8 border-b border-white/5 group cursor-pointer hover:bg-white/[0.01] transition-colors"
  >
    <div className="text-neon-green font-mono text-lg">{experience.year}</div>
    <div>
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-2xl group-hover:text-neon-green transition-colors">{experience.role}</h3>
        <ChevronRight className="text-gray-600 group-hover:text-neon-green group-hover:translate-x-1 transition-all" size={20} />
      </div>
      <div className="text-gray-400 mb-4 uppercase tracking-widest text-lg font-bold">{experience.company}</div>
      <p className="text-gray-400 max-w-3xl whitespace-pre-line line-clamp-2">{experience.description}</p>
    </div>
  </div>
);

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  stats: string;
  description: string;
  details: string[];
}

interface Experience {
  id: number;
  year: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
}

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer"
    >
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
      <div className="absolute bottom-0 left-0 p-8 w-full">
        <div className="text-neon-green text-xs font-mono mb-2 uppercase tracking-widest">{project.category}</div>
        <h3 className="text-2xl font-display mb-2">{project.title}</h3>
        <div className="text-neon-green font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.stats}
        </div>
      </div>
    </motion.div>
  );
};

function Modal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-card-bg neon-border w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-12 relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-neon-green transition-colors"
        >
          <X size={32} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full aspect-video object-cover rounded-2xl mb-8"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-6">
              <div>
                <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-2">项目背景</div>
                <p className="text-gray-400 leading-relaxed">{project.description}</p>
              </div>
              <div className="p-6 bg-neon-green/5 rounded-2xl border border-neon-green/10">
                <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-3">核心成果</div>
                <div className="text-white font-display text-lg leading-relaxed">{project.stats}</div>
              </div>
            </div>
          </div>

          <div>
            <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-2">{project.category}</div>
            <h2 className="text-4xl font-display mb-8">{project.title}</h2>
            
            <div className="space-y-8">
              <div>
                <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-4">核心动作</div>
                <ul className="space-y-4">
                  {project.details.map((detail, index) => (
                    <li key={index} className="flex gap-4 text-gray-400">
                      <span className="text-neon-green font-mono">0{index + 1}</span>
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}



function ExperienceModal({ experience, onClose }: { experience: Experience; onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-card-bg neon-border w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-12 relative"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-neon-green transition-colors"
        >
          <X size={32} />
        </button>

        <div className="space-y-8">
          <div>
            <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-2">{experience.year}</div>
            <h2 className="text-4xl font-display mb-2">{experience.role}</h2>
            <div className="text-gray-400 uppercase tracking-widest text-xl font-bold mb-6">{experience.company}</div>
            <p className="text-gray-300 text-lg leading-relaxed">{experience.description}</p>
          </div>

          <div className="h-px bg-white/5"></div>

          <div>
            <div className="text-neon-green font-mono text-xs uppercase tracking-widest mb-6">核心工作与亮点</div>
            <ul className="space-y-6">
              {experience.highlights.map((highlight, index) => (
                <li key={index} className="flex gap-4 text-gray-400">
                  <span className="text-neon-green font-mono pt-1">0{index + 1}</span>
                  <span className="leading-relaxed text-white/80">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  return (
    <div className="min-h-screen selection:bg-neon-green selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-dark-bg/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-display text-2xl font-bold tracking-tighter">
            朱<span className="text-neon-green">晓峰</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
            <a href="#about" className="hover:text-neon-green transition-colors">关于我</a>
            <a href="#skills" className="hover:text-neon-green transition-colors">擅长能力</a>
            <a href="#experience" className="hover:text-neon-green transition-colors">职业履历</a>
            <a href="#projects" className="hover:text-neon-green transition-colors">实操案例</a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section id="about" className="min-h-[90vh] flex flex-col justify-center px-6 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 text-neon-green mb-6">
              <div className="w-12 h-px bg-neon-green"></div>
              <span className="font-mono text-sm uppercase tracking-[0.3em]">12年私域与运营管理经验</span>
            </div>
            <h1 className="text-6xl md:text-[100px] leading-[0.9] mb-8 uppercase">
              全域运营 & <br />
              <span className="text-neon-green neon-glow">私域增长</span> 专家
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
              <p className="text-xl text-gray-400 leading-relaxed max-w-xl">
                深耕私域领域，曾任简知科技运营总监、博拉网络运营负责人。现创立知晓科技，专注于为企业提供私域全案咨询、运营陪跑及数字化布局服务。
              </p>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-4xl font-display text-neon-green">12+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">行业深耕</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display text-neon-green">50+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">覆盖行业</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-display text-neon-green">100+</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">带教案例</div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
          <SectionHeader number="01" title="擅长能力" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard 
              icon={Target} 
              title="私域全案咨询" 
              description="从业务诊断到策略制定，全程把控项目质量。助力奔驰南京4S店KOS项目增长120%。"
              level={98}
            />
            <SkillCard 
              icon={TrendingUp} 
              title="全域数字化布局" 
              description="统筹私域、新媒体、平台APP三大团队，覆盖用户增长-转化-留存全链路。"
              level={95}
            />
            <SkillCard 
              icon={Users} 
              title="团队带教培训" 
              description="设计《私域电商四步法》等课程，赋能企业主和运营操盘手，提升人均产值。"
              level={92}
            />
            <SkillCard 
              icon={BookOpen} 
              title="知识产品打造" 
              description="原创50万字《私域运营小绿书》，全网阅读量超100W+，具备极强的内容输出能力。"
              level={90}
            />
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-32 px-6 max-w-7xl mx-auto bg-white/[0.02] -mx-6 px-12 rounded-[4rem]">
          <SectionHeader number="02" title="职业履历" />
          <div className="flex flex-col">
            {(EXPERIENCES as Experience[]).map(exp => (
              <ExperienceItem 
                key={exp.id}
                experience={exp}
                onClick={() => setSelectedExperience(exp)}
              />
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
          <SectionHeader number="03" title="实操案例" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(PROJECTS as Project[]).map(project => (
              <ProjectCard 
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </section>

        <AnimatePresence>
          {selectedProject && (
            <Modal 
              project={selectedProject} 
              onClose={() => setSelectedProject(null)} 
            />
          )}
          {selectedExperience && (
            <ExperienceModal 
              experience={selectedExperience} 
              onClose={() => setSelectedExperience(null)} 
            />
          )}
        </AnimatePresence>

        {/* Footer */}
        <footer className="py-20 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-display mb-4">期待与您深度交流</h2>
              <p className="text-gray-500">提供企业私域咨询、运营陪跑及数字化布局服务。</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="text-neon-green font-mono text-xl">136-3136-1591</div>
              <div className="flex gap-6">
                <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all">
                  <Mail size={24} />
                </a>
                <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all">
                  <Users size={24} />
                </a>
                <a href="#" className="p-4 bg-white/5 rounded-full hover:bg-neon-green hover:text-black transition-all">
                  <BookOpen size={24} />
                </a>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-xs text-gray-600 uppercase tracking-[0.2em]">
            <div>© 2026 朱晓峰 - 知晓科技. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-neon-green">私域咨询</a>
              <a href="#" className="hover:text-neon-green">运营陪跑</a>
              <a href="#" className="hover:text-neon-green">数字化布局</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
