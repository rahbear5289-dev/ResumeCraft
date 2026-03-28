import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  User,
  Mail,
  Briefcase,
  MapPin,
  Phone,
  AtSign,
  ChevronLeft,
  Save,
  Camera,
  AlertCircle,
  CheckCircle2
} from 'lucide-react'

import AvatarUpload from '@/components/profile/AvatarUpload'

export const dynamic = 'force-dynamic'

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: { success?: string; error?: string };
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) {
    return <div className="p-10 text-center text-gray-400">Profile data not found. Please log out and log in again to sync.</div>
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[100px] animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/30 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>

      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40 transition-all">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link
              href="/dashboard"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Profile Settings</h1>
          </div>
          <Link href="/dashboard" className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 hover:opacity-80 transition-opacity">
            ResumeCraft
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        {searchParams.success && (
          <div className="mb-8 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center text-emerald-800 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-emerald-100 p-2 rounded-xl mr-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="font-semibold text-sm">Profile updated successfully!</p>
          </div>
        )}

        {searchParams.error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center text-red-800 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-red-100 p-2 rounded-xl mr-4">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <p className="font-semibold text-sm">Failed to update profile. Please try again.</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Avatar and Summary Side */}
          <div className="lg:col-span-4 flex flex-col items-center space-y-6">
            <AvatarUpload userId={user.id} initialUrl={profile.avatar_url} />

            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">{profile.full_name || 'Your Name'}</h2>
              <p className="text-blue-600 font-bold text-sm tracking-widest uppercase">{profile.job_title || 'Professional Title'}</p>
              <div className="flex items-center justify-center space-x-2 px-4 py-1.5 bg-white border border-gray-100 rounded-full shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-tighter">{profile.plan} Plan</span>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-8">
            <form action="/dashboard/profile/action" method="POST" className="space-y-8">
              <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-blue-900/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-[100px] transition-transform duration-700 group-hover:scale-110"></div>

                <h3 className="text-lg font-bold text-gray-900 mb-8 flex items-center relative z-10">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full mr-3"></div>
                  Profile Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center ml-1">
                      <User className="w-4 h-4 mr-2 text-blue-500" />
                      Full Name
                    </label>
                    <input
                      name="full_name"
                      defaultValue={profile.full_name || ''}
                      type="text"
                      className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 shadow-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center ml-1">
                      <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                      Job Title
                    </label>
                    <input
                      name="job_title"
                      defaultValue={profile.job_title || ''}
                      type="text"
                      className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 shadow-sm"
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center ml-1">
                      <AtSign className="w-4 h-4 mr-2 text-blue-500" />
                      Username
                    </label>
                    <input
                      name="username"
                      defaultValue={profile.username || ''}
                      type="text"
                      className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 shadow-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center ml-1">
                      <Phone className="w-4 h-4 mr-2 text-blue-500" />
                      Phone
                    </label>
                    <input
                      name="phone_number"
                      defaultValue={profile.phone_number || ''}
                      type="tel"
                      className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 shadow-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 flex items-center ml-1">
                      <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                      Location
                    </label>
                    <input
                      name="location"
                      defaultValue={profile.location || ''}
                      type="text"
                      className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-2xl outline-none transition-all font-medium text-gray-900 shadow-sm"
                    />
                  </div>
                </div>

                <div className="mt-8 space-y-2 relative z-10">
                  <label className="text-sm font-bold text-gray-700 ml-1">Bio</label>
                  <textarea
                    name="bio"
                    rows={4}
                    defaultValue={profile.bio || ''}
                    className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent focus:border-blue-400 focus:bg-white rounded-3xl outline-none transition-all font-medium text-gray-900 shadow-sm resize-none"
                  ></textarea>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-4">
                <Link href="/dashboard" className="px-8 py-4 font-bold text-gray-500">Discard</Link>
                <button
                  type="submit"
                  className="flex items-center space-x-3 px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl hover:bg-blue-700 transition-all"
                >
                  <Save className="w-5 h-5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
