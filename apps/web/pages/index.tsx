import { useState } from 'react';
import { separateTrack } from "@/api/demucs"
import { heroSubtitle, heroTitle } from '@/styles/headings';
import WaveformLoader from "@/components/Waveform-loader";
import FormatBadge from "@/components/format-badge";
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
    <div className="w-full flex flex-col container items-center">
     <section className="w-full text-center py-[100px]">
      <p className={heroTitle}>Extract vocals and instrumental</p>
      <p className={`${heroTitle} mb-6`}>from any track in seconds</p>
      <p className={heroSubtitle}>Upload a song and let AI split it into high-quality acapella and instrumental stems.</p>
    </section>
    {/* <section className="upload-section max-w-[720px] mt-0 mx-auto mb-[80px]">
      <div 
      className="upload-zone 
        border-2
        border-dashed
        border-gray-700
        rounded-[24px]
        px-[60px]
        py-[80px]
        text-center
        cursor-pointer
        relative
        overflow-hidden
        space-y-4
        bg-[#131318]

        transition-all
        duration-[400ms]
        ease-[cubic-bezier(0.34,1.56,0.64,1)]

        hover:border-emerald-400
        hover:-translate-y-1
        hover:shadow-[0_0_40px_rgba(52,211,153,0.45)]
      " id="uploadZone">
          <WaveformLoader />
          <h2 className="upload-text text-white font-bold">Drop your audio file here</h2>
          <p className="upload-subtext text-gray-400 font-semibold">or click to browse</p>
          <div className="upload-formats space-x-2">
              <FormatBadge>MP3</FormatBadge>
              <FormatBadge>WAV</FormatBadge>
              <FormatBadge>FLAC</FormatBadge>
              <span className="text-gray-400 text-sm">— up to 150MB</span>
          </div>
          <input type="file" id="fileInput" style={{display:"none"}} accept=".mp3,.wav,.flac,audio/mpeg,audio/wav,audio/flac" />
          <button
          id="separateBtn"
          className="
            inline-flex items-center gap-3
            px-6 py-3
            rounded-xl
            font-semibold

            bg-gradient-to-r from-emerald-400 to-emerald-500
            text-emerald-950

            shadow-[0_10px_30px_rgba(16,185,129,0.35)]
            transition-all duration-300 ease-out

            hover:-translate-y-0.5
            hover:shadow-[0_15px_45px_rgba(16,185,129,0.55)]
            hover:from-emerald-300 hover:to-emerald-400

            active:translate-y-0
            active:shadow-[0_6px_20px_rgba(16,185,129,0.4)]

            focus:outline-none focus:ring-2 focus:ring-emerald-400/60
          "
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="stroke-current"
          >
            <path
              d="M10 4V16M10 4L6 8M10 4L14 8"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>

          Separate my track
          </button>
      </div>
    </section> */}

    <section className="mt-0 mx-auto mb-[80px]">
      <div 
        className="
          border-2
          border-dashed
          border-[var(--border-color)]
          rounded-[24px]
          px-[180px]
          py-[60px]
          text-center
          cursor-pointer
          relative
          overflow-hidden
          
          transition-all
          duration-[400ms]
          ease-[cubic-bezier(0.34,1.56,0.64,1)]

          hover:border-emerald-400
          hover:-translate-y-1
          hover:shadow-[0_0_40px_rgba(52,211,153,0.45)]
        " 
        id="uploadZone"
      >
        <div className="mb-6">
          <WaveformLoader />
        </div>
        <h2 className="text-white font-bold text-2xl mb-2">Drop your audio file here</h2>
        <p className="text-[var(--text-muted)] font-semibold mb-6">or click to browse</p>
        <div className="flex items-center justify-center gap-2 mb-6">
          <FormatBadge>MP3</FormatBadge>
          <FormatBadge>WAV</FormatBadge>
          <FormatBadge>FLAC</FormatBadge>
          <span className="text-[var(--text-muted)]">— up to 150MB</span>
        </div>
        <input 
          type="file" 
          id="fileInput" 
          className="hidden" 
          accept=".mp3,.wav,.flac,audio/mpeg,audio/wav,audio/flac" 
        />
        <button
          id="separateBtn"
          className="
            inline-flex items-center gap-3
            px-6 py-3
            rounded-xl
            font-semibold

            bg-gradient-to-r from-emerald-400 to-emerald-500
            text-emerald-950

            shadow-[0_10px_30px_rgba(16,185,129,0.35)]
            transition-all duration-300 ease-out

            hover:-translate-y-0.5
            hover:shadow-[0_15px_45px_rgba(16,185,129,0.55)]
            hover:from-emerald-300 hover:to-emerald-400

            active:translate-y-0
            active:shadow-[0_6px_20px_rgba(16,185,129,0.4)]

            focus:outline-none focus:ring-2 focus:ring-emerald-400/60
          "
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="stroke-current"
          >
            <path
              d="M10 4V16M10 4L6 8M10 4L14 8"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Separate my track
        </button>
      </div>
    </section>

    </div>
  );
}
