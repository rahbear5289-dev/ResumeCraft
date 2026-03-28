'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { User, Camera, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface AvatarUploadProps {
  userId: string
  initialUrl?: string
}

export default function AvatarUpload({ userId, initialUrl }: AvatarUploadProps) {
  const [avatarUrl, setAvatarUrl] = useState(initialUrl)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const supabase = createClient()
  const router = useRouter()

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setIsUploading(true)

      // 1. Upload file to Supabase Storage
      const fileExt = file.name.split('.').pop()
      const filePath = `${userId}/${Math.random()}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, {
          upsert: true
        })

      if (uploadError) throw uploadError

      // 2. Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath)

      // 3. Update profiles table
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId)

      if (updateError) throw updateError

      // 4. Update UI
      setAvatarUrl(publicUrl)
      router.refresh() // Sync with server-side components

    } catch (error) {
      console.error('Error uploading avatar:', error)
      alert('Failed to upload image. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative group">
        <div className="w-44 h-44 rounded-[2.5rem] bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center border-8 border-white shadow-2xl overflow-hidden relative transition-transform hover:scale-[1.02] duration-500">
          {avatarUrl ? (
            <Image src={avatarUrl} alt="Profile" width={176} height={176} className="w-full h-full object-cover" unoptimized />
          ) : (
            <User className="w-16 h-16 text-blue-400 drop-shadow-sm" />
          )}

          {isUploading ? (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
              <Loader2 className="w-10 h-10 text-white animate-spin" />
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
            >
              <Camera className="w-8 h-8 text-white" />
            </div>
          )}
        </div>

        <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl shadow-xl border border-gray-100">
          <div className={`w-4 h-4 rounded-full ${isUploading ? 'bg-amber-500' : 'bg-emerald-500'} ring-4 ${isUploading ? 'ring-amber-100' : 'ring-emerald-100'} animate-pulse`}></div>
        </div>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        className="hidden"
      />
      
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="text-xs font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors flex items-center bg-blue-50 px-4 py-2 rounded-full border border-blue-100 hover:border-blue-200"
      >
        Change Photo
      </button>
    </div>
  )
}
