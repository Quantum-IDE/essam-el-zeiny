import { cache } from 'react'
import { getStudent } from '@/lib/data'
import type { Student } from '@/lib/types'

/** Demo navigation only. Uses the default sample student for static export compatibility. */
export const requireStudent = cache(async (): Promise<Student> => {
  const student = await getStudent('default')
  if (!student) throw new Error('Default sample student is missing')
  return student
})
