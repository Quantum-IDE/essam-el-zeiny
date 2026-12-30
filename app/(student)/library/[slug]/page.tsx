import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FileViewer } from '@/components/library/file-viewer'
import { getFile, getFiles } from '@/lib/data'
import { requireStudent } from '@/lib/session'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const files = await getFiles()
  return files.map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const file = await getFile((await params).slug)
  return { title: file?.title ?? 'عارض الملف', description: file?.category.name }
}

export default async function FilePage({ params }: Props) {
  await requireStudent()
  const file = await getFile((await params).slug)
  if (!file) notFound()
  return <FileViewer file={file} />
}
