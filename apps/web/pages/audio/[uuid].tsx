import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import { getTrackStatus, processTrack } from "@/api/demucs";
import WavesurferPlayer from "@wavesurfer/react";

import { Kbd } from "@/ui/kbd"

export default function AudioPage() {
  const router = useRouter();
  const { uuid } = router.query as { uuid: string };
  const [originalName, setOriginalName] = useState<any>("");

  const [wavesurferVocals, setWavesurferVocals] = useState<any>(null);
  const [wavesurferInstrumental, setWavesurferInstrumental] = useState<any>(null);
  
  const [isPlayingVocals, setIsPlayingVocals] = useState(false);
  const [isPlayingInstrumental, setIsPlayingInstrumental] = useState(false);
  
  const [vocalsCurrentTime, setVocalsCurrentTime] = useState(0);
  const [vocalsDuration, setVocalsDuration] = useState(0);
  const [instrumentalCurrentTime, setInstrumentalCurrentTime] = useState(0);
  const [instrumentalDuration, setInstrumentalDuration] = useState(0);
  
  const [vocalsVolume, setVocalsVolume] = useState(0.8);
  const [instrumentalVolume, setInstrumentalVolume] = useState(0.8);

  const [ready, setReady] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uuid) return;

    let interval: NodeJS.Timeout;

    const checkAndProcess = async () => {
      try {
        setIsChecking(true);
        const { status, original_name } = await getTrackStatus(uuid);
        setIsChecking(false);

        if(original_name) {
          setOriginalName(original_name)
        }

        if (status === "completed") {
          setReady(true);
          return;
        }
       

        setIsProcessing(true);
        await processTrack(uuid);
        
        interval = setInterval(async () => {
          const { status: currentStatus } = await getTrackStatus(uuid);
          if (currentStatus === "completed") {
            clearInterval(interval);
            setReady(true);
            setIsProcessing(false);
          }
        }, 2000);

      } catch (err) {
        setError(err instanceof Error ? err.message : "Processing failed");
        setIsProcessing(false);
        setIsChecking(false);
      }
    };

    checkAndProcess();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [uuid]);

  // Update time for vocals
  useEffect(() => {
    if (!wavesurferVocals) return;
    
    const updateTime = () => {
      setVocalsCurrentTime(wavesurferVocals.getCurrentTime());
    };
    
    const updateDuration = () => {
      setVocalsDuration(wavesurferVocals.getDuration());
    };
    
    wavesurferVocals.on('timeupdate', updateTime);
    wavesurferVocals.on('ready', updateDuration);
    
    return () => {
      wavesurferVocals.un('timeupdate', updateTime);
      wavesurferVocals.un('ready', updateDuration);
    };
  }, [wavesurferVocals]);

  // Update time for instrumental
  useEffect(() => {
    if (!wavesurferInstrumental) return;
    
    const updateTime = () => {
      setInstrumentalCurrentTime(wavesurferInstrumental.getCurrentTime());
    };
    
    const updateDuration = () => {
      setInstrumentalDuration(wavesurferInstrumental.getDuration());
    };
    
    wavesurferInstrumental.on('timeupdate', updateTime);
    wavesurferInstrumental.on('ready', updateDuration);
    
    return () => {
      wavesurferInstrumental.un('timeupdate', updateTime);
      wavesurferInstrumental.un('ready', updateDuration);
    };
  }, [wavesurferInstrumental]);

  useEffect(() => {
    if (wavesurferVocals) {
      wavesurferVocals.setVolume(vocalsVolume);
    }
  }, [vocalsVolume, wavesurferVocals]);

  // Update volume for instrumental
  useEffect(() => {
    if (wavesurferInstrumental) {
      wavesurferInstrumental.setVolume(instrumentalVolume);
    }
  }, [instrumentalVolume, wavesurferInstrumental]);

  if (!uuid) return null;

  const onReadyVocals = (ws) => {
    setWavesurferVocals(ws);
    setIsPlayingVocals(false);
    ws.setVolume(vocalsVolume);
  };

  const onReadyInstrumental = (ws) => {
    setWavesurferInstrumental(ws);
    setIsPlayingInstrumental(false);
    ws.setVolume(instrumentalVolume);
  };

  const onPlayPauseVocals = () => {
    if (wavesurferVocals) {
      if (wavesurferInstrumental && wavesurferInstrumental.isPlaying()) {
        wavesurferInstrumental.pause();
      }
      wavesurferVocals.playPause();
    }
  };

  const onPlayPauseInstrumental = () => {
    if (wavesurferInstrumental) {
      if (wavesurferVocals && wavesurferVocals.isPlaying()) {
        wavesurferVocals.pause();
      }
      wavesurferInstrumental.playPause();
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds === 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const downloadTrack = (type: string) => {
    window.open(`/api/demucs/download/${uuid}/${type}`, '_blank');
  };

  const downloadBoth = () => {
    window.open(`/api/demucs/download/${uuid}`, '_blank');
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      <div className="bg-grid" />
      
      {error && (
        <div className="max-w-2xl mx-auto text-center p-10 bg-red-500/10 border border-red-500/30 rounded-3xl">
          <h1 className="text-4xl font-bold mb-4 text-red-500">
            Something went wrong
          </h1>
          <p className="text-gray-400">{error}</p>
        </div>
      )}

      {!ready && !error && (
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">
            {isChecking ? "Checking status..." : "Separating audio..."}
          </h1>
          <p className="text-xl text-gray-400 mb-16">
            {isChecking 
              ? "Verifying if your track is already processed" 
              : "Our AI is analyzing and splitting your track"}
          </p>
          
          <div className="w-52 h-52 mx-auto mb-12 relative">
            <div className="w-full h-full rounded-full border-4 border-gray-800 border-t-emerald-400 border-r-emerald-300 animate-spin" />
          </div>

          <div className="bg-stone-900/50 border border-white/10 rounded-2xl p-8">
            <div className="text-gray-400 mb-4">
              {isChecking ? "Checking..." : "Processing your track..."}
            </div>
            <div className="w-full h-2 bg-stone-800 rounded-lg overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-300 rounded-lg animate-pulse" style={{ width: '60%' }} />
            </div>
          </div>
        </div>
      )}

      {ready && (
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-300 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h1 className="text-5xl font-bold">
                Separation complete!
              </h1>
            </div>
            <p className="text-xl text-gray-400">Your tracks are ready to preview and download</p>
            {
            originalName && 
              <div className="w-full flex justify-center items-center mt-6">
                <Kbd className=" bg-gray-800 text-gray-400 rounded-sm font-semibold text-xl p-4">
                  {originalName}.mp3
                </Kbd>
              </div>
          }
          </div>
         

          <div className="space-y-6 mb-12">
            <div className="bg-stone-900/50 border border-white/10 rounded-3xl p-8 hover:border-emerald-500/20 transition-all">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-300 rounded-2xl flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                      <path d="M9 18V5l12-2v13M9 13l12-2" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold">Vocals (Acapella)</h2>
                </div>
                <button 
                  onClick={() => downloadTrack('vocals')}
                  className="flex items-center gap-2 bg-stone-800 text-emerald-400 border border-emerald-500/20 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-400 hover:text-black transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download
                </button>
              </div>

              <div className="relative mb-6 p-1 border border-2 border-emerald-400 rounded-lg overflow-hidden">
                  <WavesurferPlayer
                    height={80}
                    waveColor="rgba(156, 163, 175, 0.2)"
                    progressColor="#34D399"
                    url={`/api/demucs/audio/${uuid}/vocals`}
                    onReady={onReadyVocals}
                    onPlay={() => setIsPlayingVocals(true)}
                    onPause={() => setIsPlayingVocals(false)}
                    cursorColor="#34D399"
                    cursorWidth={2}
                    barWidth={2}
                    barGap={1}
                    barRadius={2}
                  />
              </div>

              <div className="flex items-center gap-6 flex-wrap">
                <button 
                  onClick={onPlayPauseVocals}
                  className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-300 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  {isPlayingVocals ? (
                    <svg viewBox="0 0 24 24" fill="#000" className="w-7 h-7">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="#000" className="w-7 h-7 ml-1">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  )}
                </button>
                
                <div className="flex items-center gap-3 text-gray-400 font-mono">
                  <span>{formatTime(vocalsCurrentTime)}</span>
                  <span>/</span>
                  <span>{formatTime(vocalsDuration)}</span>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-gray-400">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={vocalsVolume}
                    onChange={(e) => setVocalsVolume(parseFloat(e.target.value))}
                    className="w-24 h-1 bg-emerald-700 rounded-lg cursor-pointer accent-emerald-400"
                  />
                </div>
              </div>
            </div>

            <div className="bg-stone-900/50 border border-white/10 rounded-3xl p-8 hover:border-emerald-500/20 transition-all">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-300 rounded-2xl flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold">Instrumental</h2>
                </div>
                <button 
                  onClick={() => downloadTrack('instrumental')}
                  className="flex items-center gap-2 bg-stone-800 text-emerald-400 border border-emerald-500/20 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-400 hover:text-black transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download
                </button>
              </div>

              <div className="mb-6">
                <WavesurferPlayer
                  height={80}
                  waveColor="rgba(156, 163, 175, 0.2)"
                  progressColor="#34D399"
                  url={`/api/demucs/audio/${uuid}/instrumental`}
                  onReady={onReadyInstrumental}
                  onPlay={() => setIsPlayingInstrumental(true)}
                  onPause={() => setIsPlayingInstrumental(false)}
                  cursorColor="#34D399"
                  cursorWidth={2}
                  barWidth={2}
                  barGap={1}
                  barRadius={2}
                />
              </div>

              <div className="flex items-center gap-6 flex-wrap">
                <button 
                  onClick={onPlayPauseInstrumental}
                  className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-300 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                >
                  {isPlayingInstrumental ? (
                    <svg viewBox="0 0 24 24" fill="#000" className="w-7 h-7">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="#000" className="w-7 h-7 ml-1">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  )}
                </button>
                
                <div className="flex items-center gap-3 text-gray-400 font-mono">
                  <span>{formatTime(instrumentalCurrentTime)}</span>
                  <span>/</span>
                  <span>{formatTime(instrumentalDuration)}</span>
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-gray-400">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={instrumentalVolume}
                    onChange={(e) => setInstrumentalVolume(parseFloat(e.target.value))}
                    className="w-24 h-1 bg-emerald-700 rounded-lg cursor-pointer accent-emerald-400"

                  />
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={downloadBoth}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-400 to-emerald-300 text-black text-lg font-bold py-4 px-12 rounded-2xl w-full max-w-md mx-auto hover:scale-105 transition-transform"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download both tracks
          </button>
        </div>
      )}
    </div>
  );
}
