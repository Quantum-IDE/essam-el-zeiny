import { LoadingPage } from '@/components/states/loading'
import { crops } from '@/lib/data/plates'

export default function Loading() {
  return <LoadingPage plate="lymph-node" view={crops.cortex.view} rows={6} />
}
