import { http } from "./index";

export type DemucsHealth = {
  message: string;
};

export type SeparateResponse = {
  trackId: string;
  vocalUrl: string;
  instrumentalUrl: string;
};

/**
 * GET /api/demucs
 */
export async function getDemucsHealth(): Promise<DemucsHealth> {
  const { data } = await http.get<DemucsHealth>("/demucs");
  return data;
}

/**
 * POST /api/demucs/separate
 * Upload audio + séparation
 */
export async function separateTrack(params: {
  file: File;
  baseName?: string;
}): Promise<SeparateResponse> {
  const form = new FormData();
  form.append("file", params.file);
  if (params.baseName) form.append("baseName", params.baseName);

  const { data } = await http.post<SeparateResponse>(
    "/demucs/",
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (event) => {
        if (!event.total) return;
        const percent = Math.round((event.loaded * 100) / event.total);
        console.log(`Upload: ${percent}%`);
      },
    }
  );

  return data;
}



/**
 * GET /api/demucs/retrieve/:uuid
 * Dowload les fichiers audio séparés
 */
export async function downloadSeparateAudio(uuid: string): Promise<SeparateResponse> {

  const { data } = await http.get<SeparateResponse>(
    `/demucs/${uuid}`,
  );

  return data;
}


/**
 * GET /api/demucs/retrieve/:uuid
 * Retourner les fichiers audio séparés
 */
export async function retrieveSeparateAudio(uuid: string): Promise<SeparateResponse> {

  const { data } = await http.get<SeparateResponse>(
    `/demucs/${uuid}`,
  );

  return data;
}




