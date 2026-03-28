import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function POST(request: Request) {
  const formData = await request.formData()
  
  const full_name = formData.get('full_name') as string
  const job_title = formData.get('job_title') as string
  const username = formData.get('username') as string
  const phone_number = formData.get('phone_number') as string
  const location = formData.get('location') as string
  const bio = formData.get('bio') as string

  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      full_name,
      job_title,
      username,
      phone_number,
      location,
      bio,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id)

  if (error) {
    console.error('Failed to update profile:', error)
    redirect('/dashboard/profile?error=true')
  }

  // Also update Chatflow users table
  await supabase
    .from('users')
    .update({
      name: full_name,
      bio: bio,
      last_seen: new Date().toISOString()
    })
    .eq('id', user.id)

  redirect('/dashboard/profile?success=true')
}
