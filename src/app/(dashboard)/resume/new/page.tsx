import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, LayoutTemplate } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function NewResumePage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: templates } = await supabase.from('templates').select('*')

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <div>
                  <Link href="/dashboard" className="text-gray-400 hover:text-gray-500 transition-colors">
                    Dashboard
                  </Link>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <ChevronRight className="flex-shrink-0 h-5 w-5 text-gray-400" aria-hidden="true" />
                  <span className="ml-4 text-sm font-medium text-gray-900 border-none inline-block pb-0.5 border-b-2 border-[var(--primary)]">
                    Choose Template
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Select a Template</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg text-balance">
            Choose a starting layout. You can always change the template and colors later without losing your data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {templates?.map((template) => (
            <div key={template.id} className="group relative flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-200 hover:border-blue-400 overflow-hidden transform hover:-translate-y-1">
              <div className="aspect-[1/1.4] bg-gray-100 flex items-center justify-center p-6 border-b border-gray-100">
                <div className="w-full h-full bg-white shadow-sm border border-gray-200 flex flex-col items-center justify-center p-4">
                  <LayoutTemplate className="w-12 h-12 text-gray-300 mb-2" />
                  <span className="text-xs text-center text-gray-400 font-medium tracking-wide uppercase">{template.id}</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{template.name}</h3>
                  {template.is_premium && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-sm">
                      Premium
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 flex-1 leading-relaxed">{template.description}</p>
                <form action="/resume/new/action" method="post" className="mt-6">
                  <input type="hidden" name="template_id" value={template.id} />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg text-[var(--primary)] bg-blue-50 hover:bg-blue-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 group-hover:bg-[var(--primary)] group-hover:text-white"
                  >
                    Select Template
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
