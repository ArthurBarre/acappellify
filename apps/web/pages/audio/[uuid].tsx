import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { retrieveSeparateAudio } from "@/api/demucs"

const AudioPage = () => {
  const router = useRouter();
  const { uuid } = router.query;


  return (
    <section className="w-1/2 h-full bg-gray-100">
      {uuid && (
        <a href={`/demucs/download/${uuid}`} download>
          Click to download
        </a>
      )}
      <audio controls src={`/demucs/audio/${uuid}/instrumental`} />
      <audio controls src={`/demucs/audio/${uuid}/vocals`} />
      <audio controls src={`/demucs/audio/${uuid}`} />
    </section>
  );
};

export default AudioPage;
