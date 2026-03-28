import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import EditorClient from './EditorClient'

export const dynamic = 'force-dynamic'

export default async function EditResumePage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch resume metadata
  const { data: metadata, error: metaError } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', params.id)
    .single()

  if (metaError || !metadata) {
    console.error('Failed to load resume metadata:', metaError)
    redirect('/dashboard?error=not_found')
  }

  // Fetch resume data
  const { data: resumeData, error: dataError } = await supabase
    .from('resume_data')
    .select('*')
    .eq('resume_id', params.id)
    .single()

  if (dataError || !resumeData) {
    console.error('Failed to load resume data:', dataError)
    redirect('/dashboard?error=not_found')
  }

  return (
    <EditorClient initialData={resumeData} metadata={metadata} />
  )
}
