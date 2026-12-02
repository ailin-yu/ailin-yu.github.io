import { useReducedMotion } from 'motion/react'
import type { CSSProperties } from 'react'
import { ProjectCaseLayout } from '@/components/portfolio/ProjectCaseLayout'
import { ZoomableCaseImage } from '@/components/portfolio/ZoomableCaseImage'
import { caseHref } from '@/content/portfolio-catalog'
import { researchFigures } from '@/content/research-media'
import { DataAgentStrategyIllustration } from '@/components/portfolio/DataAgentStrategyIllustration'
import { SectionTitle, DesignTitle, BulletTitle, ProjectVideo } from '@/components/portfolio/ProjectCaseMedia'

const processInformationFigure = researchFigures[0]

const strategies = [
  { number: '01', title: '人 & Agent 协作框架', copy: '围绕同一问题持续追问，随时掌握任务进展，按需展开细节，在关键步骤介入判断。', figure: 'steps' as const },
  { number: '02', title: '让分析成果可信、可用', copy: '结论可追溯至原始数据。小应用通过 Skill 编排报告与图表，让成果易于阅读、分享和复用。', figure: 'ready' as const },
  { number: '03', title: '降低企业接入与复用成本', copy: '为自定义 Agent 配置数据源、知识库和推送周期，团队即可按时收到日报或周报。', figure: 'connect' as const },
]

const applicationExamples = [
  { name: 'app-report', caption: '网页报告', bordered: true, alt: '网页报告产物示例', width: 1488, height: 837 },
  { name: 'app-infographic', caption: '信息图', bordered: true, alt: '信息图产物示例', width: 1600, height: 900 },
  { name: 'app-ppt-light', caption: 'PPT Light 主题', bordered: true, alt: 'PPT 默认浅色主题产物示例', width: 1280, height: 715 },
  { name: 'app-ppt-dark', caption: 'PPT Dark 主题', bordered: false, alt: 'PPT 深色主题产物示例', width: 1280, height: 715 },
]

// Opaque card bounds exclude asymmetric transparent shadow padding.
const humanCards = [
  { src: 'human-choice.webp', alt: '业务口径选择卡片', width: 2016, height: 1936, centerY: 928, visibleHeight: 1840 },
  { src: 'human-confirm.webp', alt: 'SQL 执行确认卡片', width: 2656, height: 1792, centerY: 880, visibleHeight: 1696 },
]


const mobileScreens = [
  { src: 'mobile-home.png?v=45669f3b4bf0', alt: '移动端首页：通过对话或推荐任务开始分析' },
  { src: 'mobile-plan.png?v=86fccacf8a62', alt: '移动端计划：查看分析任务的执行计划' },
  { src: 'mobile-running.png?v=fe8bb7303c0d', alt: '移动端运行中：查看分析进展与结果' },
]

export default function DataAgentCasePage() {
  const reducedMotion = useReducedMotion()
  return <ProjectCaseLayout slug="data-agent" title="Data Agent" role="设计负责人" hero={<ProjectVideo src="/cases/data-agent/product-film.mp4?v=e43903ac98" poster="/cases/data-agent/product-film.webp" label="Data Agent 产品介绍完整视频" />}>
          <section className="da-overview" id="da-overview" aria-label="产品介绍">
            <p>Data Agent 是一款企业级数据分析智能体，帮助业务人员和数据分析师利用企业数据快速获得业务洞察。它需要兼顾两类需求：业务人员需要在不会编写复杂 SQL 的情况下，快速获取支持业务判断的数据结果；数据分析师则需要核验结果、理解原因，并围绕问题持续深入探索。</p>
            <p>项目始于 2025 年 Agent 产品形态探索初期，许多交互方式仍待定义。我作为产品设计负责人，协助推动产品方向，与工程师协同 Coding，持续打磨产品细节。从产品落地到市场推广，每个环节都凝聚着我的心血。探索中形成的 Agent 透明度研究，也发表于 CSCW Companion 2025（第一作者），并沉淀了 3 项发明专利。</p>
          </section>
          <section className="da-strategy" id="da-strategy">
            <SectionTitle>Design Strategy</SectionTitle>
            <p className="da-strategy-summary">企业可以直接使用 Data Agent 控制台，也可以通过 SDK 或 MCP 将分析能力接入自己的产品。设计的核心，是让 Data Agent 的价值在不同入口都能完整交付。</p>
            <div className="da-strategy-grid">{strategies.map(item => <div className="da-strategy-item" key={item.number}><span className="da-strategy-number" lang="en">{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p><DataAgentStrategyIllustration kind={item.figure} /></div>)}</div>
          </section>
          <section className="da-highlights" id="da-highlights">
            <SectionTitle>Design Highlights</SectionTitle>
            <section className="da-design da-story da-workbench" id="da-workbench">
              <DesignTitle number="01">在三栏工作台中持续探索同一业务问题</DesignTitle>
              <div className="da-design-copy">
                <p>数据分析通常围绕同一个业务场景持续对话与探索。用户需要随时核对数据和知识来源，也需要在一段时间后回到任务时，重新理解分析的上下文。</p>
                <p>因此，以单个分析任务作为工作台的组织单位。左栏保留本次任务的数据与知识来源，中栏用对话推进分析，右栏呈现执行过程和成果。用户可以对照来源与结果继续分析，隔一段时间回来，也能从上次的发现接着探索。</p>
                <p>在 UI 表达上，以分析内容、信息层级和操作状态为主，保持专业、克制的界面，让用户的注意力留在数据与判断上。</p>
              </div>
              <figure className="project-figure"><ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/apps-overview-still.webp' : '/cases/data-agent/apps-overview.mp4'} alt="三栏分析工作台：左侧为数据与知识上下文，中间为分析对话，右侧为执行过程与产物" width={2629} height={1478} /><figcaption>三栏工作台保留分析上下文</figcaption></figure>
            </section>
            <section className="da-design da-story da-analysis" id="da-analysis">
              <DesignTitle number="02">用任务拓扑呈现子任务状态与依赖</DesignTitle>
              <div className="da-design-copy">
                <p>早期版本通过流式 Notebook 展示取数、分析和绘图过程，用户需要阅读连续的代码与图表来理解执行情况。随着 Agent 架构升级到 Agent Team，通过多子任务并行执行降低耗时。原有的线性展示方式难以表达各条执行链路的状态与依赖。</p>
                <p>用户反馈也表明，大量代码增加了理解成本。多数情况下，用户关注的是子任务进行到哪一步、是否在等待其他任务；取数和绘图逻辑则在需要核查时查看。</p>
                <p>因此，优化后的复杂模式保留适中的过程透明度，通过任务拓扑呈现子任务状态与依赖关系，需要核查时再展开阶段产物和代码，让用户能够掌握整体进展，并追溯具体的分析依据。</p>
              </div>
              <div className="da-media-grid da-process-comparison">
                <figure className="project-figure">
                  <ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/notebook-before-still.webp' : '/cases/data-agent/notebook-before.mp4'} alt="早期分析界面：左侧对话与业务口径确认，右侧 Notebook 连续展示 Python 代码、图表与分析步骤" width={1800} height={1014} />
                  <figcaption>Before 流式 Notebook</figcaption>
                </figure>
                <figure className="project-figure">
                  <ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/complex-mode-still.webp' : '/cases/data-agent/complex-mode.mp4'} alt="Agent Team 并行分析：通过任务拓扑查看依赖、子任务状态和执行详情" width={2016} height={1258} />
                  <figcaption>After 分层呈现并行任务</figcaption>
                </figure>
              </div>
              <div className="da-transparency">
                <BulletTitle>任务驱动的过程透明度</BulletTitle>
                <p className="da-design-copy">简单问数时，用户更关心能否快速得到结果，展开计算细节会增加阅读负担。因此，Agent 根据任务复杂度选择流式输出方式。简单任务直接给出答案，复杂分析则逐步呈现执行进展，供用户按需展开关键步骤、核验分析依据。</p>
                <figure className="project-figure"><ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/query-mode.webp' : '/cases/data-agent/query-mode.mp4'} alt="快速问数：直接呈现数据与图表结果" width={2000} height={1125} /><figcaption>快速问数直接呈现结果</figcaption></figure>
              </div>
              <div className="da-human"><BulletTitle>在需要业务判断时，让用户介入</BulletTitle><p className="da-design-copy">过程可见之后，还需要明确何时由用户判断。业务口径有歧义时，将问题转化为具体选项供用户澄清；SQL 可能影响数据库性能时，说明执行影响，并提供确认入口。</p><div className="da-media-grid">{humanCards.map(card => <figure className="project-figure" key={card.src}><div className="da-media-slot da-human-card-frame" style={{ '--human-image-height': `${78 * card.height / card.visibleHeight}%`, '--human-center-y': `${100 * card.centerY / card.height}%` } as CSSProperties}><ZoomableCaseImage src={`/cases/data-agent/${card.src}`} alt={card.alt} width={card.width} height={card.height} /></div><figcaption>{card.src === 'human-choice.webp' ? '澄清业务口径' : '确认 SQL 执行影响'}</figcaption></figure>)}</div></div>
            </section>
            <section className="da-design da-story da-apps" id="da-apps">
              <DesignTitle number="03">用小应用降低分析门槛，用 Skill 提升产物质量</DesignTitle>
              <div className="da-design-copy">
                <p>从哪些维度分析数据、用什么形式呈现结论，都需要专业经验。网页报告、信息图和 PPT 等小应用封装了常用的分析思路与视觉主题。业务人员按阅读、分享或汇报的需要选择应用，就能从自己的业务问题开始分析。</p>
                <p>早期 AI 生成的报告模板感较强，结论与依据的层次不够清晰。各应用内置的编排 Skill 规定了信息的主次、图表选择和版式规则，让网页报告能展开结论背后的依据，信息图则突出适合快速浏览的关键指标。</p>
              </div>
              <div className="da-media-grid da-apps-examples">{applicationExamples.map(item => <figure className={`project-figure${item.bordered ? ' da-app-example-bordered' : ''}`} key={item.name} data-application={item.name}><ZoomableCaseImage src={`/cases/data-agent/${item.name}${reducedMotion ? '-still.webp' : '.mp4'}`} alt={item.alt} width={item.width} height={item.height} /><figcaption>{item.caption}</figcaption></figure>)}</div>
            </section>
            <section className="da-design da-story da-enterprise" id="da-enterprise">
              <DesignTitle number="04">降低企业建设数据与知识资产的操作成本</DesignTitle>
              <p className="da-design-copy">企业要用 Data Agent 分析自己的业务，接入数据只是第一步。Agent 还需要掌握企业的指标口径、数据血缘和数据语义，才能理解一个指标该怎么算、数据来自哪些上游表、字段在业务中代表什么。这一环节的设计重点是降低企业建设这套资产底座的操作成本，让团队能按需接入库表，也能直接利用已有文档积累业务知识。</p>
              <div className="da-story-part">
                <BulletTitle>数据中心</BulletTitle>
                <p className="da-design-copy">企业可以上传文件，也可以连接已有数据库。接入数据库时，用户先配置连接，再选择业务所需的库表。接入后，各来源的库表统一收录在数据目录中，后续分析可以直接查找和复用。</p>
                <div className="da-media-grid da-enterprise-data-grid">
                  <figure className="project-figure"><div className="da-enterprise-data-frame"><ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/data-import-masked-still.webp' : '/cases/data-agent/data-import-masked.mp4'} alt="导入数据：上传文件或连接企业数据库" width={3000} height={1686} /></div><figcaption>导入数据</figcaption></figure>
                  <figure className="project-figure"><div className="da-enterprise-data-frame"><ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/data-directory-still.webp' : '/cases/data-agent/data-directory.mp4'} alt="数据目录：浏览数据源与库表信息" width={2000} height={1125} /></div><figcaption>数据目录</figcaption></figure>
                </div>
              </div>
              <div className="da-story-part">
                <BulletTitle>知识库</BulletTitle>
                <p className="da-design-copy">指标定义和计算口径往往已经写在企业的业务文档里。用户可以直接上传现有文档，也可以用文本补充一条口径，在分析对话中选用相应的知识库。需要核对时，可以在知识图谱中查看业务实体之间的关系，并追溯到知识来源。</p>
                <figure className="project-figure"><ZoomableCaseImage src={reducedMotion ? '/cases/data-agent/knowledge-graph-still.webp' : '/cases/data-agent/knowledge-graph.mp4'} alt="知识图谱：查看业务实体、关系与语义信息" width={3020} height={1694} /><figcaption>通过知识图谱核查业务关系与来源</figcaption></figure>
              </div>
              <section className="da-story-part da-cross-platform" id="da-cross-platform">
                <BulletTitle>适配移动端，让数据洞察更直观</BulletTitle>
                <p className="da-design-copy">在移动端调整信息布局与操作区域，通过生成式 UI 将数据洞察呈现为图表与卡片，帮助用户更直观地理解分析结果。</p>
                <div className="da-cross-platform-media">
                  <img className="da-cross-platform-background" src="/cases/data-agent/mobile-background.png" width={1000} height={1000} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <div className="da-cross-platform-phones">{mobileScreens.map(screen => <figure className="project-figure da-cross-platform-phone" key={screen.src}><ZoomableCaseImage src={`/cases/data-agent/${screen.src}`} alt={screen.alt} width={856} height={1776} fullResolution /></figure>)}</div>
                </div>
              </section>
            </section>
          </section>
          <section className="da-results" id="da-results">
            <SectionTitle>Results</SectionTitle>
            <div className="da-result-row da-result-idc"><div className="da-result-copy"><h3 className="da-bullet-title">获评 IDC 中国 Data Agent 领导者</h3><p>2026 年厂商评估中，阿里云的产品能力与战略规划评分均居首。</p></div><figure className="project-figure"><ZoomableCaseImage src="/cases/aidbs/idc-marketscape-2026.png" alt="IDC MarketScape 中国 Data Agent 2026 年厂商评估图：阿里云位于领导者区域" width={930} height={918} /></figure></div>
            <div className="da-result-row"><div className="da-result-copy"><h3 className="da-bullet-title"><span>2025.09</span><span>云栖大会正式发布</span></h3><p>由现阿里云 CTO 李飞飞于技术主论坛发布。</p></div><figure className="project-figure"><ZoomableCaseImage src="/cases/data-agent/yunqi-launch.webp" alt="云栖大会 Data Agent 正式发布现场" width={3200} height={1800} /></figure></div>
            <div className="da-result-summary">
              <div className="da-result-summary-copy">
                <h3 className="da-bullet-title">研究与设计沉淀</h3>
                <p className="da-design-copy">Agent 过程透明度研究发表于 CSCW Companion 2025（第一作者）；产品设计探索同时沉淀了 3 项发明专利。</p>
                <a className="project-text-link da-result-research-link" href={caseHref('cscw')}>查看 Agent 过程透明度研究<span aria-hidden="true">→</span></a>
              </div>
              <figure className="project-figure">
                <ZoomableCaseImage src={processInformationFigure.src} alt={processInformationFigure.alt} width={processInformationFigure.width} height={processInformationFigure.height} />
              </figure>
            </div>
          </section>
  </ProjectCaseLayout>
}
