import FileInput from "./file-input"
import { separateTrack } from "@/api/demucs"

const LeftApp = () => {

  const handleFileChange = (e)=>{
    const file = e.target.files[0];
    console.log("Fichier sélectionné :", file);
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
    </section>
  )
}

export default LeftApp