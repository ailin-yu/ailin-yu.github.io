import type { ProjectCase } from './types'

// Official repository figures, pinned source and hashes: public/cases/playbook/sources.json.
export const playbookCase: ProjectCase = {
  slug: 'playbook', title: 'Vibe Designing Playbook', role: '共同作者', state: 'draft', source: 'docs/专业影响力内容Spec.md',
  hero: { src: '/influence/playbook-cover.png', alt: 'Vibe Designing Playbook 官方封面', width: 3360, height: 2000 },
  overview: [
    'Vibe Designing Playbook 是我们在阿里云的业务设计中，将思考与实践整理成的一份开源指南，面向用 AI 协作设计、以及设计 AI 产品的设计师与开发者。我作为共同作者，独立撰写「动态交互」章节，并参与「设计工程」章节的内容共建与 Playbook 网页版实现，让读者能结合图示与交互演示理解方法的使用方式。',
    '在业务实践中，我们持续探索两个问题：如何让 AI 理解业务中的设计标准，生成可用的界面；当 Agent 开始替用户执行任务，设计又该如何支持人与 AI 的协作。我们把这些探索中的方法、案例和交互演示写成 Playbook，并开源到 GitHub，供更多团队阅读、使用和讨论。',
  ],
  credits: [{ label: '共同作者', names: ['Yan Zhu', 'Ailin Yu', 'Zehui Jin'] }],
  linksPosition: 'overview',
  links: [
    { label: '在线阅读', href: 'https://alibaba-cloud-design.github.io/vibe-designing-playbook/' },
    { label: 'GitHub 仓库', href: 'https://github.com/Alibaba-Cloud-Design/vibe-designing-playbook' },
  ],
  chapters: [
    {
      id: 'playbook-preview', label: '内容概览', english: 'Inside the Playbook', numbered: true,
      items: [
        {
          id: 'playbook-engineering', title: '设计工程',
          paragraphs: ['如何把设计判断交给 AI 执行？这一章将业务语义、组件规则与设计标准写成 Agent 可读取的声明和契约，沿 Design I/O 链路进入规划、界面生成与验收。'],
          media: [{ src: '/cases/playbook/design-io-light.svg', darkSrc: '/cases/playbook/design-io-dark.png', alt: 'Design I/O：理解规划、信息架构、组件、交互与评估回流', width: 2794, height: 946, caption: 'Design I/O 生成链路' }],
        },
        {
          id: 'playbook-interaction', title: '动态交互',
          paragraphs: ['我独立撰写这一章，重点梳理 Agent 产品中的交互设计：用户如何表达意图，界面如何按任务组织信息，以及人在什么节点需要确认、介入和修正。章节以 Agent Experience Loop 连接用户意图、Agent 行动与人的评估和控制，并结合过程透明度与生成式界面，说明协作如何发生。'],
          media: [{ src: '/cases/playbook/experience-loop-light.svg', darkSrc: '/cases/playbook/experience-loop-dark.svg', alt: 'Agent Experience Loop：用户意图、Agent 行动、界面协作与用户控制', width: 2000, height: 1128, caption: 'Agent Experience Loop' }],
        },
        {
          id: 'playbook-evolution', title: '自我进化',
          paragraphs: ['生成结果如何持续改进？这一章讨论将设计标准转为 Evaluator 的评估依据，让问题反馈回生成流程，形成评估、修正与再次生成的循环。'],
          media: [{ src: '/cases/playbook/evaluator-loop-light.svg', darkSrc: '/cases/playbook/evaluator-loop-dark.svg', alt: 'Evaluator 自我进化闭环', width: 1193, height: 704, caption: 'Evaluator 评估闭环' }],
        },
      ],
    },
  ],
}
