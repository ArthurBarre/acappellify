import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Res, StreamableFile, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request, Response } from 'express';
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

  @Post('process/:uuid')
  processTrack(@Param('uuid') uuid: string) {
    return this.demucsService.processTrack(uuid);
  }

  @Get('status/:uuid')
  getTrackStatus(@Param('uuid') uuid: string) {
    return this.demucsService.getTrackStatus(uuid);
  }

  @Get('download/:uuid')
  async downloadTrack(@Param('uuid') uuid: string, @Res() res: Response) {
    const response = await this.demucsService.downloadTrack(uuid);
    
    res.setHeader('Content-Type', response.headers['content-type'] || 'application/zip');
    res.setHeader('Content-Disposition', response.headers['content-disposition'] || 'attachment');
    
    response.data.pipe(res);
  }

  @Get('audio/:uuid/vocals')
  async getVocals(
    @Param('uuid') uuid: string, 
    @Req() req: Request,
    @Res() res: Response
  ) {
    const response = await this.demucsService.getAudioFile(uuid, 'vocals', req.headers);
    
    if (response.headers['content-type']) {
      res.setHeader('Content-Type', response.headers['content-type']);
    }
    if (response.headers['content-length']) {
      res.setHeader('Content-Length', response.headers['content-length']);
    }
    if (response.headers['accept-ranges']) {
      res.setHeader('Accept-Ranges', response.headers['accept-ranges']);
    }
    if (response.headers['content-range']) {
      res.setHeader('Content-Range', response.headers['content-range']);
    }
    
    res.status(response.status);
    
    response.data.pipe(res);
  }

  @Get('audio/:uuid/instrumental')
  async getInstrumental(
    @Param('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const response = await this.demucsService.getAudioFile(uuid, 'instrumental', req.headers);
    
    if (response.headers['content-type']) {
      res.setHeader('Content-Type', response.headers['content-type']);
    }
    if (response.headers['content-length']) {
      res.setHeader('Content-Length', response.headers['content-length']);
    }
    if (response.headers['accept-ranges']) {
      res.setHeader('Accept-Ranges', response.headers['accept-ranges']);
    }
    if (response.headers['content-range']) {
      res.setHeader('Content-Range', response.headers['content-range']);
    }
    
    res.status(response.status);
    
    response.data.pipe(res);
  }

  @Get('audio/:uuid')
  async getOriginal(
    @Param('uuid') uuid: string,
    @Req() req: Request,
    @Res() res: Response
  ) {
    const response = await this.demucsService.getAudioFile(uuid, undefined, req.headers);
    
    if (response.headers['content-type']) {
      res.setHeader('Content-Type', response.headers['content-type']);
    }
    if (response.headers['content-length']) {
      res.setHeader('Content-Length', response.headers['content-length']);
    }
    if (response.headers['accept-ranges']) {
      res.setHeader('Accept-Ranges', response.headers['accept-ranges']);
    }
    if (response.headers['content-range']) {
      res.setHeader('Content-Range', response.headers['content-range']);
    }
    
    // Set status code (important for range requests)
    res.status(response.status);
    
    response.data.pipe(res);
  }

  @Get()
  async findAll() {
    const data = await this.demucsService.getDemucsData();
    return { message: data };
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
