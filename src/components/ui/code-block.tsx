// Plain-text parts adapted from the shadcn/ui Radix Code Block (MIT).
// https://ui.shadcn.com/docs/components/radix/code-block
import { useEffect, useState, type ComponentProps } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CodeBlock(props: ComponentProps<'div'>) {
  return <div data-slot="code-block" {...props} />
}

export function CodeBlockContent({ children, ...props }: ComponentProps<'pre'>) {
  return <pre data-slot="code-block-content" dir="ltr" tabIndex={0} {...props}>
    <code data-slot="code-block-code">{children}</code>
  </pre>
}

export function CodeBlockCopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const copied = status === 'copied'
  const label = copied ? '已复制' : '复制命令'

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setStatus('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  return <>
    <Button data-slot="code-block-copy-button" data-copied={copied || undefined}
      type="button" variant="ghost" size="icon" aria-label={label} title={label} onClick={copy}>
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
    </Button>
    <span className={status === 'error' ? undefined : 'sr-only'} data-slot="code-block-status" role="status">
      {copied ? '命令已复制' : status === 'error' ? '复制失败，请手动选择并复制命令。' : ''}
    </span>
  </>
}
