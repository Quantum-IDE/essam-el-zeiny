import type { Metadata } from 'next'
import { WatchPage } from '@/components/media/watch-page'
import { getVideo, getVideos } from '@/lib/data'
import { requireStudent } from '@/lib/session'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const videos = await getVideos('default', 'explain')
  return videos.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const student = await requireStudent()
  const video = await getVideo(student.id, 'explain', (await params).slug)
  return { title: video?.title ?? 'مشاهدة الشرح', description: video ? `${video.title}، ${video.unit.name}` : undefined }
}

export default async function ExplainVideoPage({ params }: Props) {
  return <WatchPage kind="explain" slug={(await params).slug} />
}
