import { useState } from 'react';
import FileInput from "@/components/file-input"
import { separateTrack } from "@/api/demucs"
import { Button } from "@/ui/button"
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
    <div className="w-full h-screen flex flex-row">
     <section className="w-1/2 h-full">
      <FileInput 
        label="Son"
        description="Selectionnez un fichier audio à télécharger."
        onChange={(e) => handleFileChange(e)}
      />
      <Button onClick={handleClick}>
        send file
      </Button>

      {trackId && 
        <a href={`/demucs/retrieve/${trackId}`} download>Click to download</a>
      }
    </section>
    </div>
  );
}
