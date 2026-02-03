import { useState } from 'react';
import { separateTrack } from "@/api/demucs"
import { heroSubtitle, heroTitle } from '@/styles/headings';
import FileUpload from '@/components/file-upload';
import HowItWorks from '@/components/how-it-works';

// import { useRouter } from 'next/router'

export default function App() {
  // const router = useRouter()
  const [ file, setFile ] = useState(null)
  const [trackId, setTrackId] = useState("")
  const handleFileChange = (e)=>{
    const file = e.target.files[0];
    setFile(file)
  
  }

  const handleClick = () => {
    separateTrack({file})
      .then((response)=>{
        const { track_id } = response
        setTrackId(track_id)
        // router.push(`/audio/${track_id}`);
        console.log("Réponse de la séparation :", response);
      })
      .catch((error)=>{
        console.error("Erreur lors de la séparation :", error);
      });
  }

  const downloadFile = () => {

  }

  return (
    <>
      <div className="bg-grid" />
      <div className="w-full flex flex-col container items-center space-y-[100px] py-[100px] relative z-10">
        <section className="w-full text-center">
          <p className={heroTitle}>Extract vocals and instrumental</p>
          <p className={`${heroTitle} mb-6`}>from any track in seconds</p>
          <p className={heroSubtitle}>Upload a song and let AI split it into high-quality acapella and instrumental stems.</p>
        </section>

        <section className="mt-0 mx-auto mb-[80px]">
          <FileUpload />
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
