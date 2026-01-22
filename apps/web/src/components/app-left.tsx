import { useState } from 'react';
import FileInput from "./file-input"
import { separateTrack } from "@/api/demucs"
import { Button } from "@/ui/button"


const LeftApp = () => {
  const [ file, setFile ] = useState(null)
  const handleFileChange = (e)=>{
    const file = e.target.files[0];
    console.log("Fichier sélectionné :", file);
    setFile(file)
   
  }

  const handleClick = () => {
    separateTrack({file})
      .then((response)=>{
        console.log("Réponse de la séparation :", response);
      })
      .catch((error)=>{
        console.error("Erreur lors de la séparation :", error);
      });
  }

  return(
    <section className="w-1/2 h-full bg-gray-100">
      <FileInput 
        label="Son"
        description="Selectionnez un fichier audio à télécharger."
        onChange={(e) => handleFileChange(e)}
      />
      <Button onClick={handleClick}>
        send file
      </Button>
    </section>
  )
}

export default LeftApp