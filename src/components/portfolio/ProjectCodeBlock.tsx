import { CodeBlock, CodeBlockContent, CodeBlockCopyButton } from '@/components/ui/code-block'

export function ProjectCodeBlock({ code, label }: { code: string; label: string }) {
  return <CodeBlock className="project-code-block">
    <CodeBlockContent aria-label={label}>{code}</CodeBlockContent>
    <CodeBlockCopyButton value={code} />
  </CodeBlock>
}
