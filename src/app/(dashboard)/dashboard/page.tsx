import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus, FileText, Download, MoreVertical, LogOut, User } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export const dynamic = 'force-dynamic'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: resumes, error } = await supabase
    .from('resumes')
    .select('id, title, template_id, updated_at, download_count, is_public')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  if (error) {
    console.error(error)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--primary)] to-blue-500">
            ResumeCraft
          </Link>
          <div className="flex items-center space-x-4">
            <div className="text-sm font-medium text-gray-700">{user.email}</div>
            <Link
              href="/dashboard/profile"
              className="flex items-center text-gray-500 hover:text-blue-600 transition-colors bg-white px-3 py-1.5 rounded-md border border-gray-200 hover:border-blue-200"
            >
              <User className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Profile</span>
            </Link>
            <form action="/auth/logout" method="post" className="inline">
              <button className="flex items-center text-gray-500 hover:text-red-600 transition-colors bg-white px-3 py-1.5 rounded-md border border-gray-200 hover:border-red-200">
                <LogOut className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">Log out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {searchParams.error === 'create_failed' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl flex items-center shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-red-100 p-2 rounded-lg mr-4">
              <Plus className="w-5 h-5 text-red-600 rotate-45" />
            </div>
            <div>
              <p className="font-bold">Failed to create resume</p>
              <p className="text-sm opacity-90">There was an unexpected error. Please try again or contact support if the problem persists.</p>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">Your Resumes</h1>
            <p className="mt-2 text-gray-500">Manage and edit your professional resumes.</p>
          </div>
          <Link
            href="/resume/new"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-white bg-[var(--primary)] hover:bg-blue-800 shadow-sm transition-all shadow-[var(--primary)]/20 hover:shadow-md"
          >
            <Plus className="-ml-1 mr-2 h-5 w-5" />
            Create New Resume
          </Link>
        </div>

        {!resumes || resumes.length === 0 ? (
          <div className="relative block w-full border-2 border-gray-300 border-dashed rounded-xl p-16 text-center hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all bg-white shadow-sm mt-8">
            <FileText className="mx-auto h-16 w-16 text-blue-200" />
            <h3 className="mt-4 text-lg font-bold text-gray-900">No resumes yet</h3>
            <p className="mt-1 text-sm text-gray-500 mb-6">Create your first resume to get started on your job search.</p>
            <Link
              href="/resume/new"
              className="inline-flex items-center px-6 py-3 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-[var(--primary)] hover:bg-blue-800 transition-colors"
            >
              <Plus className="-ml-1 mr-2 h-5 w-5" />
              Create First Resume
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {resumes.map((resume) => (
              <div key={resume.id} className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all hover:border-[var(--primary)]/30 flex flex-col h-full transform hover:-translate-y-1">
                <div className="aspect-[1/1.414] bg-gray-100 flex items-center justify-center relative border-b border-gray-100 p-4">
                  <div className="w-full h-full bg-white shadow-sm border border-gray-200 overflow-hidden relative">
                    {/* Placeholder for thumbnail */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50/50 flex flex-col p-4">
                      <div className="w-1/2 h-3 bg-gray-200 rounded mb-2"></div>
                      <div className="w-3/4 h-2 bg-gray-200 rounded mb-4"></div>

                      <div className="w-full h-px bg-gray-200 mb-4"></div>

                      <div className="w-1/3 h-2 bg-gray-200 rounded mb-2"></div>
                      <div className="w-full h-1.5 bg-gray-100 rounded mb-1"></div>
                      <div className="w-full h-1.5 bg-gray-100 rounded mb-1"></div>
                      <div className="w-5/6 h-1.5 bg-gray-100 rounded mb-4"></div>
                    </div>
                  </div>

                  {/* Actions Overlay */}
                  <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3 backdrop-blur-[2px]">
                    <Link
                      href={`/resume/${resume.id}/edit`}
                      className="px-4 py-2 bg-[var(--primary)] text-white font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
                    >
                      Edit
                    </Link>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2 relative z-10">
                    <h3 className="text-lg font-bold text-gray-900 truncate pr-6 group-hover:text-[var(--primary)] transition-colors">
                      {resume.title}
                    </h3>
                  </div>

                  <div className="mt-auto pt-4 flex items-center justify-between text-xs text-gray-500 border-t border-gray-100">
                    <span className="flex items-center text-gray-400">
                      <FileText className="w-3 h-3 mr-1" />
                      {resume.template_id}
                    </span>
                    <span className="flex items-center">
                      Updated {formatDistanceToNow(new Date(resume.updated_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
