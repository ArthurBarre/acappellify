import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DemucsService } from './demucs.service';
import { CreateDemucDto } from './dto/create-demuc.dto';
import { UpdateDemucDto } from './dto/update-demuc.dto';

@Controller('demucs')
export class DemucsController {
  constructor(private readonly demucsService: DemucsService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 200 * 1024 * 1024 }, // 200MB
    }),
  )
  create(@UploadedFile() file: Express.Multer.File) {
    return this.demucsService.create(file);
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
