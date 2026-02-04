import { http } from "./index";

export type DemucsHealth = {
  message: string;
};

export type SeparateResponse = {
  track_id: string;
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
 * Upload audio - retourne l'UUID immédiatement
 */
export async function separateTrack(file: File): Promise<SeparateResponse> {
  const form = new FormData();
  form.append("file", file);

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
 * POST /api/demucs/process/:uuid
 * Lance le traitement de séparation audio
 */
export async function processTrack(uuid: string): Promise<{ status: string; track_id: string }> {
  const { data } = await http.post(`/demucs/process/${uuid}`);
  return data;
}

/**
 * GET /api/demucs/status/:uuid
 * Vérifie le statut du traitement
 */
export async function getTrackStatus(uuid: string) {
  const { data } = await http.get(`/demucs/status/${uuid}`);
  return data as { status: "pending" | "completed"; track_id: string, original_name: string };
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




