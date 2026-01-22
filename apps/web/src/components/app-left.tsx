import FileInput from "./file-input"

const LeftApp = () => {

  const handleFileChange = (e)=>{
    console.log(e);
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