import WaveformLoader from "@/components/Waveform-loader";
import FormatBadge from "@/components/format-badge";

const FileUpload = ({ handleFileChange }) => {
  const handleZoneClick = (e) => {
    if (e.target.closest('#separateBtn')) {
      return;
    }
    document.getElementById('fileInput')?.click();
  };

  return(
    <div 
      className="
        border-2
        border-dashed
        border-gray-500
        rounded-[24px]
        px-[180px]
        py-[60px]
        text-center
        cursor-pointer
        relative
        overflow-hidden
        bg-stone-950
        
        transition-all
        duration-[400ms]
        ease-[cubic-bezier(0.34,1.56,0.64,1)]

        hover:border-emerald-400
        hover:-translate-y-1
        hover:shadow-[0_0_40px_rgba(52,211,153,0.45)]
      " 
      id="uploadZone"
      onClick={handleZoneClick}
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
        <span className="text-gray-400">— up to 150MB</span>
      </div>
      <input 
        type="file" 
        id="fileInput" 
        className="hidden" 
        accept=".mp3,.wav,.flac,audio/mpeg,audio/wav,audio/flac" 
        onChange={(e) => handleFileChange(e)}
      />
      <button
        id="separateBtn"
        className="
          inline-flex items-center gap-3
          px-6 py-3
          rounded-xl
          font-semibold

          bg-gradient-to-r from-emerald-400 to-emerald-500
          text-emerald-900

          shadow-[0_10px_30px_rgba(16,185,129,0.35)]
          transition-all duration-300 ease-out

          hover:-translate-y-0.5
          hover:shadow-[0_15px_45px_rgba(16,185,129,0.55)]
          hover:from-emerald-300 hover:to-emerald-400
          hover:text-white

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
  )
}

export default FileUpload;