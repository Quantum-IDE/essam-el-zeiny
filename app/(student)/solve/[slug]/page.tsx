import type { Metadata } from 'next'
import { WatchPage } from '@/components/media/watch-page'
import { getVideo, getVideos } from '@/lib/data'
import { requireStudent } from '@/lib/session'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const videos = await getVideos('default', 'solve')
  return videos.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const student = await requireStudent()
  const video = await getVideo(student.id, 'solve', (await params).slug)
  return { title: video?.title ?? 'مشاهدة الحل', description: video ? `${video.title}، ${video.unit.name}` : undefined }
}

export default async function SolveVideoPage({ params }: Props) {
  return <WatchPage kind="solve" slug={(await params).slug} />
}
