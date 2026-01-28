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
    const { data } = await axios.get(`${DEMUCS_BASE_URL}/`);
    return data;
  }
}
