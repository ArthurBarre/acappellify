import { Injectable } from '@nestjs/common';

import FormData from 'form-data';
import { DEMUCS_BASE_URL } from '../constants';
import { UpdateDemucDto } from './dto/update-demuc.dto';
import { http } from '../config/axios';

@Injectable()
export class DemucsService {
  async create(file: Express.Multer.File) {
    const form = new FormData();

    // IMPORTANT: on envoie le buffer comme fichier
    form.append('file', file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype,
      knownLength: file.size,
    });

    const { data } = await http.post(`${DEMUCS_BASE_URL}/separate-audio`, form);
    return data;
  }

  async processTrack(uuid: string) {
    const { data } = await http.post(`${DEMUCS_BASE_URL}/process/${uuid}`);
    return data;
  }

  async getTrackStatus(uuid: string) {
    const { data } = await http.get(`${DEMUCS_BASE_URL}/status/${uuid}`);
    return data;
  }

  async downloadTrack(uuid: string) {
    const response = await http.get(`${DEMUCS_BASE_URL}/download/${uuid}`, {
      responseType: 'stream',
    });
    return response;
  }

  async getAudioFile(uuid: string, type?: 'vocals' | 'instrumental', headers?: any) {
    const url = type 
      ? `${DEMUCS_BASE_URL}/audio/${uuid}/${type}`
      : `${DEMUCS_BASE_URL}/audio/${uuid}`;
    
    const requestHeaders: any = {};
    if (headers?.range) {
      requestHeaders['Range'] = headers.range;
    }
    
    const response = await http.get(url, {
      responseType: 'stream',
      headers: requestHeaders,
    });
    return response;
  }

  findAll() {
    return `This action returns all demucs`;
  }

  findOne(id: number) {
    return `This action returns a #${id} demuc`;
  }

  update(id: number, updateDemucDto: UpdateDemucDto) {
    console.log(updateDemucDto);
    return `This action updates a #${id} demuc`;
  }

  remove(id: number) {
    return `This action removes a #${id} demuc`;
  }

  async getDemucsData() {
    const { data } = await http.get(`${DEMUCS_BASE_URL}/`);
    return data;
  }
}
