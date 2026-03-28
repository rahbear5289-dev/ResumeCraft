import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function POST(request: Request) {
  const formData = await request.formData()
  const template_id = formData.get('template_id') as string

  if (!template_id) {
    redirect('/resume/new')
  }

  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Create new resume entry in database
  const { data: resume, error } = await supabase
    .from('resumes')
    .insert({
      user_id: user.id,
      template_id,
      title: 'Untitled Resume',
    })
    .select()
    .single()

  if (error || !resume) {
    console.error('Failed to create resume:', error)
    redirect('/dashboard?error=create_failed')
  }

  // Create corresponding resume_data entry
  const { error: dataError } = await supabase
    .from('resume_data')
    .insert({
      resume_id: resume.id,
      // Uses defaults from database schema
    })

  if (dataError) {
    console.error('Failed to initialize resume data:', dataError)
    // Clean up
    await supabase.from('resumes').delete().eq('id', resume.id)
    redirect('/dashboard?error=create_failed')
  }

  redirect(`/resume/${resume.id}/edit`)
}
