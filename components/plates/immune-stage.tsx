import { Suspense } from 'react'

type ImmuneStageProps = {
  /** Read by assistive technology in place of the visual. */
  description: string
  /** Shown now, while a future scene loads, and as the no-script view. */
  poster: React.ReactNode
  /**
   * Future 3D scene. It may suspend while loading. It must fill its container, provide keyboard
   * controls, stop motion under prefers-reduced-motion, and render `fallback` itself if WebGL fails.
   */
  scene?: React.ReactNode
  /** Replaces the poster while the scene loads. Defaults to the poster. */
  loading?: React.ReactNode
}

/** The replaceable visual of the immune page. Pass `scene` when the model is ready. */
export function ImmuneStage({ description, poster, scene, loading }: ImmuneStageProps) {
  return (
    <section aria-label={description} className="size-full">
      {scene ? <Suspense fallback={loading ?? poster}>{scene}</Suspense> : poster}
    </section>
  )
}
