import { Injectable } from '@nestjs/common';
import { CreateDemucDto } from './dto/create-demuc.dto';
import { UpdateDemucDto } from './dto/update-demuc.dto';
import axios from 'axios';

import { DEMUCS_BASE_URL } from '../constants';

@Injectable()
export class DemucsService {
  create(createDemucDto: CreateDemucDto) {
    return 'This action adds a new demuc';
  }

  findAll() {
    return `This action returns all demucs`;
  }

  findOne(id: number) {
    return `This action returns a #${id} demuc`;
  }

  update(id: number, updateDemucDto: UpdateDemucDto) {
    return `This action updates a #${id} demuc`;
  }

  remove(id: number) {
    return `This action removes a #${id} demuc`;
  }

  async getDemucsData() {
    const { data } = await axios.get(DEMUCS_BASE_URL);
    return data;
  }
}
