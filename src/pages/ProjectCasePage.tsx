import { Fragment, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { AidbsChallengeIllustration } from '@/components/portfolio/AidbsChallengeIllustration'
import { CloudaiHarnessIllustrations } from '@/components/portfolio/CloudaiHarnessIllustrations'
import { useReducedMotion } from 'motion/react'
import { ProjectCaseLayout } from '@/components/portfolio/ProjectCaseLayout'
import { ProjectCredits } from '@/components/portfolio/ProjectCredits'
import { ProjectCodeBlock } from '@/components/portfolio/ProjectCodeBlock'
import { ZoomableCaseImage } from '@/components/portfolio/ZoomableCaseImage'
import { useTheme } from '@/components/portfolio/ThemeProvider'
import { MediaSlot, SectionTitle, DesignTitle, BulletTitle, ProjectVideo } from '@/components/portfolio/ProjectCaseMedia'
import { caseSectionId, getProjectCase, type CaseMedia } from '@/content/cases'
import type { CaseChapter, CaseHighlight } from '@/content/cases/types'

function CaseFigure({ media, hero = false }: { media: CaseMedia; hero?: boolean }) {
  const { theme } = useTheme()
  const reducedMotion = useReducedMotion()
  const src = reducedMotion && media.reducedMotionSrc ? media.reducedMotionSrc : theme === 'dark' && media.darkSrc ? media.darkSrc : media.src
  if (media.interactive) return <figure className="project-figure"><AidbsChallengeIllustration kind={media.interactive} src={src} alt={media.alt} />{media.caption && <figcaption>{media.caption}</figcaption>}</figure>
  if (hero && media.kind === 'video') return <ProjectVideo src={media.src} poster={media.poster} label={media.alt} />
  const visual = media.kind === 'video' ? <video controls muted playsInline preload="none" src={media.src} poster={media.poster} width={media.width} height={media.height} aria-label={media.alt} /> : <ZoomableCaseImage src={src} alt={media.alt} width={media.width} height={media.height} cropBottom={media.cropBottom} eager={hero} fullResolution={media.layout === 'wide-diagram'} />
  return <figure className={hero ? `da-hero-video project-hero-image${media.backgroundSrc ? ' project-hero-framed' : ''}` : 'project-figure'} style={hero && media.backgroundSrc ? { backgroundImage: `url("${media.backgroundSrc}")` } : undefined} data-project-entry-target={hero || undefined}>
    {media.layout === 'wide-diagram' ? <div className="project-diagram-scroll" tabIndex={0} role="region" aria-label="用户旅程图，可左右滚动查看">{visual}</div> : visual}
    {media.layout === 'wide-diagram' ? <figcaption className="project-diagram-caption">
      {media.caption}
      <span className="project-diagram-hint">左右滑动，或点击放大查看完整旅程。</span>
    </figcaption> : media.caption && <figcaption>{media.caption}</figcaption>}
  </figure>
}

type DonutShare = 'intent' | 'other'

function donutShareAt(button: HTMLButtonElement, clientX: number, clientY: number, percentage: number): DonutShare | null {
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = (clientX - left) / width - 0.5
  const y = (clientY - top) / height - 0.5
  const radius = Math.hypot(x, y)
  if (radius < 0.30 || radius > 0.5) return null
  // SVG arcs start at twelve o’clock and run clockwise.
  const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1
  return turn * 100 < percentage ? 'intent' : 'other'
}

function ResearchFinding({ finding }: { finding: NonNullable<CaseHighlight['finding']> }) {
  const [activeShare, setActiveShare] = useState<DonutShare | null>(null)
  const intent = finding.percentage
  const other = 100 - intent
  const showsOther = activeShare === 'other'
  const { label, detail } = showsOther ? finding.remainder : finding
  const value = showsOther ? other : intent
  return <figure id={finding.id} className="project-research-finding" aria-label="用户意图与 Agent 回应对照">
    <div className="research-conclusion">
      <button type="button" className="research-donut" data-share={activeShare}
        aria-label={`${label}，${value}%。切换查看另一部分`}
        onPointerMove={event => {
          if (event.pointerType !== 'touch') setActiveShare(donutShareAt(event.currentTarget, event.clientX, event.clientY, intent) ?? 'intent')
        }}
        onPointerLeave={event => { if (event.pointerType !== 'touch') setActiveShare(null) }}
        onClick={event => {
          const share = event.detail > 0 ? donutShareAt(event.currentTarget, event.clientX, event.clientY, intent) : null
          setActiveShare(share ?? (showsOther ? 'intent' : 'other'))
        }}
        onKeyDown={event => { if (event.key === 'Escape') setActiveShare(null) }}
        onBlur={() => setActiveShare(null)}>
        <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <g transform="rotate(-90 50 50)">
            <circle className="research-donut-share" cx="50" cy="50" r="39" pathLength="100"
              strokeDasharray={`${intent} ${other}`} />
            <circle className="research-donut-track" cx="50" cy="50" r="39" pathLength="100"
              strokeDasharray={`${other} ${intent}`} strokeDashoffset={-intent} />
          </g>
        </svg>
        <strong aria-hidden="true">{value}<small>%</small></strong>
      </button>
      <div>
        <p>{label}</p>
        <p className="research-implication">{detail}</p>
      </div>
    </div>
    <div className="research-exchanges">
      {finding.exchanges.map(example => <section className="research-exchange" id={example.id} aria-label={example.label} key={example.id}>
        <p className="research-request"><span className="sr-only">用户请求：</span>{example.request}</p>
        <p className="research-reply"><span lang="en">Agent</span>{example.reply}</p>
      </section>)}
    </div>
  </figure>
}

function ChapterItem({ item, number, nested = false, paragraphConnector }: { item: CaseHighlight; number?: string; nested?: boolean; paragraphConnector?: boolean }) {
  return <section className={nested ? 'project-design-subsection' : 'project-insight'} id={item.id}>
    {!item.hideTitle && (number ? <DesignTitle number={number}>{item.title}</DesignTitle> : nested ? <BulletTitle>{item.title}</BulletTitle> : <h3 className="project-insight-title">{item.title}</h3>)}
    <div className="da-design-copy">{item.paragraphs.map((copy, paragraphIndex) => <Fragment key={copy}>{paragraphConnector && paragraphIndex > 0 && <ArrowDown className="project-copy-connector" aria-hidden="true" />}<p>{copy}</p></Fragment>)}</div>
    {item.finding && <ResearchFinding finding={item.finding} />}
    {item.diagram === 'design-delivery' && <figure className="design-delivery-figure">
      <svg viewBox="0 0 440 158" role="img" aria-label="产品仓库从主干分出 design/demo，通过 Vibe Coding 实现交互，部署到预发环境进行设计评审，提交前端 CR，通过后合并主干。">
        <g fill="none" strokeWidth="2">
          <path d="M24 44H415" stroke="var(--case-faint)" />
          <path d="M28 44C49 44 41 86 64 86H361C388 86 378 44 410 44" stroke="var(--brand-6)" />
        </g>
        <g fill="var(--case-foreground)"><circle cx="28" cy="44" r="4"/><circle cx="410" cy="44" r="5"/></g>
        <g fill="var(--case-placeholder)" stroke="var(--brand-6)" strokeWidth="2.5">
          <circle cx="77" cy="86" r="5"/><circle cx="208" cy="86" r="5"/><circle cx="338" cy="86" r="5"/>
        </g>
        <g className="delivery-trunk"><text x="20" y="26">产品主干</text><text x="418" y="26" textAnchor="end">合并主干</text></g>
        <g textAnchor="middle">
          <text x="77" y="116">design/demo</text><text x="208" y="116">部署预发环境</text><text x="338" y="116">前端 CR</text>
          <g className="delivery-details"><text x="77" y="138">Vibe Coding</text><text x="208" y="138">设计评审</text><text x="338" y="138">代码审查</text></g>
        </g>
      </svg>
    </figure>}
    {item.diagram === 'cloudai-harness' && <CloudaiHarnessIllustrations />}
    {!!item.media?.length && <div className={`project-media-stack${item.columns ? ' project-media-columns' : ''}`}>{item.media.map(media => <CaseFigure key={media.src} media={media} />)}</div>}
    {item.mediaPlaceholder && <div className="project-media-stack"><MediaSlot name={item.mediaPlaceholder} /></div>}
    {item.links && <ProjectLinks links={item.links} />}
    {item.note && <p className="project-chapter-note">{item.note}</p>}
    {item.subsections?.map(child => <ChapterItem key={child.id} item={child} nested />)}
  </section>
}

function ProjectChapter({ chapter }: { chapter: CaseChapter }) {
  return <section className="project-chapter" id={chapter.id} aria-label={chapter.label}>
    <SectionTitle>{chapter.english}</SectionTitle>
    {!!chapter.paragraphs?.length && <div className="da-design-copy">{chapter.paragraphs.map(copy => <p key={copy}>{copy}</p>)}</div>}
    {!!chapter.media?.length && <div className="project-media-stack">{chapter.media.map(media => <CaseFigure key={media.src} media={media} />)}</div>}
    {!!chapter.items?.length && <div className={chapter.layout === 'columns' ? 'project-chapter-items project-chapter-items-columns' : 'project-chapter-items'}>{chapter.items.map((item, index) => <ChapterItem key={item.id} item={item} number={chapter.numbered ? String(index + 1).padStart(2, '0') : undefined} paragraphConnector={chapter.paragraphConnector} />)}</div>}
    {chapter.note && <p className="project-chapter-note">{chapter.note}</p>}
  </section>
}

function ProjectLinks({ links }: { links?: { label: string; href: string }[] }) {
  if (!links?.length) return null
  return <nav className="project-links" aria-label="项目链接">{links.map(link => {
    const internal = link.href.startsWith('#')
    return <a className="project-text-link" href={link.href} key={link.href} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noreferrer'}>{link.label}<span aria-hidden="true">{internal ? '→' : '↗'}</span></a>
  })}</nav>
}

export default function ProjectCasePage({ slug }: { slug: string }) {
  const project = getProjectCase(slug)
  if (!project) return null
  const id = (name: string) => caseSectionId(project.slug, name)
  return <ProjectCaseLayout slug={project.slug} title={project.title} role={project.role} publication={project.publication} hero={project.hero === null ? null : project.hero ? <CaseFigure media={project.hero} hero /> : <div className="da-hero-video project-hero-empty"><MediaSlot name={`${project.title} 项目首屏`} /></div>}>
    {!!project.overview?.length && <section className="da-overview" id={id('overview')} aria-label="项目介绍">
      {project.overview.map(copy => <p key={copy}>{copy}</p>)}
      <ProjectCredits credits={project.credits} />
      {!!project.teamMembers?.length && <p className="project-team">团队成员：{project.teamMembers.join('、')}。</p>}
    </section>}
    {project.linksPosition === 'overview' && <ProjectLinks links={project.links} />}
    {project.preview && <section className="project-preview" id={id('preview')}>
      <SectionTitle>{project.preview.english}</SectionTitle>
      <div className="project-preview-stack">{project.preview.items.map(item => <section className="project-preview-item" id={item.id} key={item.id} aria-label={item.title}><CaseFigure media={item.media} /></section>)}</div>
    </section>}
    {project.strategy && <section className="da-strategy" id={id('strategy')}>
      <SectionTitle>{project.strategy.english}</SectionTitle><p className="da-strategy-summary">{project.strategy.summary}</p>
      <div className="da-strategy-grid">{project.strategy.items.map((item, index) => <div className="da-strategy-item" key={item.title}><span className="da-strategy-number" lang="en">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></div>)}</div>
    </section>}
    {project.chaptersBeforeHighlights && project.chapters?.map(chapter => <ProjectChapter chapter={chapter} key={chapter.id} />)}
    {project.highlights && <section className="da-highlights" id={id('highlights')}>
      <SectionTitle>{project.highlights.english}</SectionTitle>
      {project.highlights.items.map((item, index) => <section className="da-design project-design" id={item.id} key={item.id}>
        {item.credit ? <div className="project-design-heading">
          <DesignTitle number={String(index + 1).padStart(2, '0')}>{item.title}</DesignTitle>
          <p className="project-design-credit">{item.credit}</p>
        </div> : <DesignTitle number={String(index + 1).padStart(2, '0')}>{item.title}</DesignTitle>}
        <div className="da-design-copy">{item.paragraphs.map(copy => <p key={copy}>{copy}</p>)}</div>
        {item.media?.length ? <div className={`project-media-stack${item.columns ? ' project-media-columns' : ''}`}>{item.media.map(media => <CaseFigure key={media.src} media={media} />)}</div> : !item.subsections?.length && <div className="project-media-stack"><MediaSlot name={item.title} /></div>}
        {item.subsections?.map(subsection => <section className="project-design-subsection" id={subsection.id} key={subsection.id}>
          <BulletTitle>{subsection.title}</BulletTitle>
          <div className="da-design-copy">{subsection.paragraphs.map(copy => <p key={copy}>{copy}</p>)}</div>
          {!!subsection.comparisonNotes?.length && <ol className="project-comparison-notes" aria-label="对比观察点">{subsection.comparisonNotes.map((note, noteIndex) => <li key={note.title}>
            <p className="project-comparison-note-title"><span aria-hidden="true">{String(noteIndex + 1).padStart(2, '0')}</span>{note.title}</p>
            <p>{note.copy}</p>
          </li>)}</ol>}
          {subsection.diagram === 'cloudai-harness' && <CloudaiHarnessIllustrations />}
          {!!subsection.media?.length && <div className={`project-media-stack${subsection.columns ? ' project-media-columns' : ''}`}>{subsection.media.map(media => <CaseFigure key={media.src} media={media} />)}</div>}
        </section>)}
      </section>)}
    </section>}
    {!project.chaptersBeforeHighlights && project.chapters?.map(chapter => <ProjectChapter chapter={chapter} key={chapter.id} />)}
    {project.results && <section className="da-results" id={id('results')}>
      <SectionTitle>{project.results.english || 'Results'}</SectionTitle>{project.results.summary && <p className="da-design-copy">{project.results.summary}</p>}
      {!!project.results.content?.length && <div className="da-design-copy">{project.results.content.map((block, index) => block.kind === 'paragraph'
        ? <p key={index}>{block.text}</p>
        : <ProjectCodeBlock code={block.code} label={block.label} key={index} />)}</div>}
      {!!project.results.awards?.length && <ul className="project-awards" aria-label="获奖清单">{project.results.awards.map(award => <li key={award.title}>{award.title}</li>)}</ul>}
      {project.results.items?.map((item, index) => <div className="da-result-row" id={project.results?.numbered ? id(`result-${index + 1}`) : undefined} key={item.title}><div className="da-result-copy">{project.results?.numbered ? <DesignTitle number={String(index + 1).padStart(2, '0')}>{item.title}</DesignTitle> : <BulletTitle>{item.title}</BulletTitle>}<p>{item.copy}</p></div>{item.media && <CaseFigure media={item.media} />}</div>)}
      {project.results.table && <figure className="project-results-table"><table><thead><tr>{project.results.table.headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{project.results.table.rows.map(row => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} lang="en">{cell}</td>)}</tr>)}</tbody></table><figcaption>{project.results.table.caption}</figcaption></figure>}
    </section>}
    {project.reflection && <section className="project-chapter" id={id('reflection')} aria-label="项目总结"><SectionTitle>Reflection</SectionTitle><div className="da-design-copy"><p>{project.reflection}</p></div></section>}
    {project.linksPosition !== 'overview' && <ProjectLinks links={project.links} />}
  </ProjectCaseLayout>
}
