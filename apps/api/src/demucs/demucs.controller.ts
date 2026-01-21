import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DemucsService } from './demucs.service';
import { CreateDemucDto } from './dto/create-demuc.dto';
import { UpdateDemucDto } from './dto/update-demuc.dto';

@Controller('demucs')
export class DemucsController {
  constructor(private readonly demucsService: DemucsService) {}

  @Post()
  create(@Body() createDemucDto: CreateDemucDto) {
    return this.demucsService.create(createDemucDto);
  }

  @Get()
  async findAll() {
    const data = await this.demucsService.getDemucsData();
    return { message: data };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.demucsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDemucDto: UpdateDemucDto) {
    return this.demucsService.update(+id, updateDemucDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.demucsService.remove(+id);
  }
}
