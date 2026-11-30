import type { ProjectCase } from './types'
export const aidbsCase: ProjectCase = {
  slug: 'aidbs', title: 'AI Database Service', role: '产品设计负责人', state: 'draft', source: 'docs/projects/AIDBS-内容Spec.md',
  hero: { kind: 'video', src: '/cases/aidbs/aidbs-full.mp4?v=84ea0f69bb', poster: '/cases/aidbs/aidbs-full-poster.webp', alt: 'AIDBS 完整产品演示', width: 1920, height: 1080 },
  overview: [
    'AIDBS 是面向企业的 AI 原生数据库服务，覆盖数据底座建设、数据与业务语义管理、数据分析和数据库运维的数据全生命周期，帮助企业数据能被 Agent 理解、使用，也帮企业管好数据库。',
    '作为 AIDBS 的产品设计负责人，我从产品体验到市场宣发系统地打造了这款产品。在多个产研团队独立建设的情况下，我从全局视角分析用户与 Agent 的对话数据，定位跨模块的任务断点，推动产品从传统 B 端控制台转向意图驱动的 GenUI 形态。',
    '在这个项目中，我与产品经理、研发工程师以 AI Native 的方式在同一代码仓库协同开发。我和另一位设计师共同建设了 CloudAI 设计资产，让 Agent 能够读取设计规则、调用组件和模板，团队成员由此可以依据同一套规范开发和评审界面代码。这套设计资产也作为专业规范，复用到了其他 20+ 项目里。',
  ],
  chapters: [
    {
      id: 'aidbs-challenge', label: '设计挑战', english: 'Design Challenges', numbered: true, layout: 'columns',
      items: [
        {
          id: 'aidbs-agent-era', title: '传统 B 端产品\nGUI 的局限性', outlineLabel: '传统 GUI 的局限性',
          paragraphs: ['控制台按产品和功能分层，用户需要先理解导航结构，才能找到任务入口。'],
          media: [{ interactive: 'depth', src: '/cases/aidbs/challenges/challenge-depth-light.svg?v=file-drawers-v3', darkSrc: '/cases/aidbs/challenges/challenge-depth-dark.svg?v=file-drawers-v3', alt: '三个依次拉开的索引抽屉，表示从产品到实例再到具体操作的层级', width: 1360, height: 800 }],
        },
        {
          id: 'aidbs-agent-selection', title: '用户需要自行\n选择和切换 Agent', outlineLabel: 'Agent 的选择与切换',
          paragraphs: ['同一角色所需的功能分散在多个产品中，用户需要了解各个 Agent 的能力范围，再按任务选择入口。'],
          media: [{ interactive: 'silos', src: '/cases/aidbs/challenges/challenge-silos-light.svg?v=selector-v1', darkSrc: '/cases/aidbs/challenges/challenge-silos-dark.svg?v=selector-v1', alt: '手动选择器在数据与诊断两个模块之间切换', width: 1360, height: 800 }],
        },
        {
          id: 'aidbs-genui-opportunity', title: '给出建议之后，\n任务如何继续？', outlineLabel: '从建议到操作',
          paragraphs: ['Agent 给出冗长的操作说明后，用户仍需返回控制台核对参数、提交操作。'],
          media: [{ interactive: 'gap', src: '/cases/aidbs/challenges/challenge-gap-light.svg?v=long-manuscript-v1', darkSrc: '/cases/aidbs/challenges/challenge-gap-dark.svg?v=long-manuscript-v1', alt: '长篇文字建议从出纸口连续送出，纸稿起伏延伸', width: 1360, height: 800 }],
        },
      ],
    },
    {
      id: 'aidbs-highlights', label: '关键设计', english: 'Design Highlights', numbered: true,
      items: [
        {
          id: 'aidbs-unified-entry', title: '从固定导航到意图驱动', columns: true,
          paragraphs: [
            'AIDBS 1.0 将原本独立的数据库工具整合到同一平台。控制台沿用按产品和功能划分的导航，用户发起任务前仍需判断要进入哪个子产品、使用哪项功能，复杂度问题并没有被解决。',
            '因此，我提出以统一对话入口整合专业 Agent、数据资产和开发工具，并 vibe coding 了一个可运行的 demo 推动产研团队达成共识。以统一的 Agent 入口心智，让用户专注于表达自己的意图，Agent 去调用相应原子能力。同时在过渡期，熟悉各子产品的用户仍可沿用原有入口的独立形态。',
          ],
          media: [
            { src: '/cases/aidbs/entry-before-834b295cf8.webp', alt: '改版前的 AIDBS 首页，左侧导航和首页卡片按产品与功能分组', caption: 'Before 按产品选择入口', width: 3200, height: 1812 },
            { src: '/cases/aidbs/entry-00441acd72.mp4', reducedMotionSrc: '/cases/aidbs/entry-00441acd72-poster.webp', alt: '统一入口中的对话区与能力导航，可按需进入专业 Agent、数据资产和开发工具', caption: 'After 从意图发起任务', width: 2400, height: 1360 },
          ],
        },
        {
          id: 'aidbs-genui', title: 'GenUI 动态生成 Agent 界面，实现任务闭环',
          paragraphs: [
            '有了统一的入口和 Agent 自动路由是第一步。',
            '9 月的用户的输入与 Agent 输出的数据表明，72% 表达了明确的执行意图，其余 28% 属于咨询类意图，但这 72% 的操作意图里，Agent 往往只列出了冗长的说明和控制台的操作步骤，用户仍需返回控制台核对参数、提交操作。',
          ],
          finding: {
            id: 'aidbs-research',
            percentage: 72,
            label: '用户有明确执行意图',
            detail: 'Agent 往往只列出操作步骤',
            remainder: { label: '咨询类意图', detail: '用户希望获得解释或操作指导。' },
            exchanges: [
              { id: 'aidbs-diagnosis-request', label: '实例健康检查', request: '帮我看看这个实例的健康情况', reply: '这个实例的指标情况如下，CPU 使用率、内存使用率、连接数……' },
              { id: 'aidbs-resource-request', label: '数据库购买', request: '我想买一个数据库', reply: '请前往数据库售卖页，选择地域和实例规格后下单。' },
            ],
          },
          subsections: [
            {
              id: 'aidbs-contextual-ui', title: '用 GenUI 在对话里确认操作', hideTitle: true, columns: true,
              paragraphs: [
                '除了任务不闭环，冗长的文本回复也让用户很难找到重点，生成式界面（GenUI）提供了很好的解决方式，把 GUI 的表达力带到 Agent 回复里，动态生成界面。',
                '以运维场景中排查订单查询变慢的原因为例，趋势图帮助用户定位异常时段。需要变更时，直接把推荐操作做成卡片，用户只需核对后点击即可，带来了更低的理解成本和操作成本。',
              ],
              media: [
                { src: '/cases/aidbs/diagnosis-markdown-full.webp', alt: '完整 Markdown 诊断回复，依次列出实例指标、慢 SQL、索引建议、效果预估与变更风险。', caption: '纯 Markdown 给出诊断与建议', width: 1440, height: 2562 },
                { src: '/cases/aidbs/diagnosis-genui-full.webp', alt: '完整 GenUI 诊断对话，从实例检查、指标趋势和慢 SQL 分析，到添加索引的操作卡片。', caption: 'GenUI 在回复里确认变更', width: 1029, height: 1821, cropBottom: 14 },
              ],
            },
            { id: 'aidbs-genui-judgment', title: 'case1 运维：从异常诊断到推荐操作', outlineLabel: '运维诊断与执行',
              paragraphs: [
                '数据库运维人员需要保障系统的稳定性，当业务出了问题，需要去控制台上找到对应的实例，并从监控大盘里找到异常的指标，再去进行根因分析。整个链路很长，且需要很高的专业知识。',
                '我们将这些运维领域专家经验封装成 Skill，让 Agent 能快速、准确地排查出来问题，并提供解决方案。在这里，GenUI 把这些相关的性能指标用图表可视化出来，并且从视觉上拉开信息层级，让用户可以快速地获取到关键信息。',
                '此外，比端侧通用 Agent 多做的一步是，把操作建议组织成配置项可调整的 UI 卡片，直接在回路中完成操作闭环。',
              ],
              media: [
                { src: '/cases/aidbs/operations-d4b85bd73a.mp4', reducedMotionSrc: '/cases/aidbs/operations-d4b85bd73a-poster.webp', alt: "数据库运维闭环演示：CPU 异常诊断、SQL 限流建议、用户确认限流并核对执行结果", width: 2400, height: 1360 },
              ],
            },
            { id: 'aidbs-genui-action', title: 'case2 购买：从推荐规格到直接下单', outlineLabel: '资源推荐与选用',
              paragraphs: [
                '购买云数据库需要确定实例类型、计算规格、存储容量和网络配置。对初次接触云产品的用户和独立开发者而言，选型的难点在于判断业务规模和预算分别对应怎样的配置。',
                '如果能像一个售前专家一样，根据用户的业务情况，推荐合适的方案呢？Agent 引导用户去表达清楚业务的规模和诉求，匹配规格等参数，打包成方案，让用户可以直接完成下单购买，并在购买后引导完成使用前的白名单、账密配置等必要操作，让更多小白、独立开发者也能轻松完成。',
              ],
              media: [
                { src: '/cases/aidbs/purchase-977b98ebf3.mp4', reducedMotionSrc: '/cases/aidbs/purchase-977b98ebf3-poster.webp', alt: "数据库资源推荐演示：确认业务用途、地域与规模，展示推荐理由、三种方案比较及卡片内选用入口", width: 2400, height: 1360 },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'aidbs-delivery', label: '设计工程', english: 'Design Engineering', layout: 'columns',
      items: [
        { id: 'aidbs-assets', title: '建设 GenUI 资产',
          paragraphs: ['为了实现 Agent 动态生成交互界面，协同前端共建了一套 GenUI 的物料资产。我们在开源组件/协议的基础上，定义了适配业务属性和增强信息组织方式的渲染规则。'],
          media: [{ src: '/cases/cloudai/genui-assets.webp', alt: 'CloudAI 的 GenUI 资产图，展示组件注册到 Catalog 的方式，以及由多种组件组成的诊断模板', width: 2400, height: 1233 }],
          links: [{ label: '查看 CloudAI GenUI', href: '#/projects/cloudai#cloudai-genui' }],
        },
        { id: 'aidbs-demo', title: 'AI Native 的设计协同',
          paragraphs: ['在日常的工作中，我早已深入代码仓库协同，贡献生产级代码提 CR 合并主干。此外，我还将设计系统、设计经验封装成 Skill 接入仓库，让团队成员依据同一套规范开发和评审界面代码。'],
          diagram: 'design-delivery',
          links: [{ label: '查看 CloudAI Design I/O', href: '#/projects/cloudai#cloudai-rules' }],
        },
      ],
    },
  ],
}
