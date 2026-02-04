import { useState } from 'react';
import { separateTrack } from "@/api/demucs"
import { heroSubtitle, heroTitle } from '@/styles/headings';
import FileUpload from '@/components/file-upload';
import HowItWorks from '@/components/how-it-works';

import { useRouter } from 'next/router'

export default function App() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const handleFileChange = async (e: any) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsLoading(true);

    const { track_id } = await separateTrack(file);

    router.push(`/audio/${track_id}`);
  };

  return (
    <>
      <div className="bg-grid" />
      <div className="w-full flex flex-col container items-center space-y-[100px] py-[100px] relative z-10 container">
        <section className="w-full text-center">
          <p className={heroTitle}>Extract vocals and instrumental</p>
          <p className={`${heroTitle} mb-6`}>from any track in seconds</p>
          <p className={heroSubtitle}>Upload a song and let AI split it into high-quality acapella and instrumental stems.</p>
        </section>

        <section className="mt-0 mx-auto mb-[80px]">
          {
            isLoading ? <div>chargement</div>:
            <FileUpload handleFileChange={handleFileChange} />
          }
        </section>

        <section className="w-full mx-auto mb-[80px]"> 
          <h2 className="text-5xl text-center font-bold">
            How it works
          </h2>
          <HowItWorks />
        </section>

        <section className="w-full mx-auto mb-[80px] flex flex-col"> 
          <div className="w-full border border-[0.8px] border-gray-700" />
          <div className="text-center text-gray-600 mt-16">
            2026 Acapellify. Created by ordinarthur
          </div>
        </section>
      </div>
    </>
  );
}
