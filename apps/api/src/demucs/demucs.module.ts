import { Module } from '@nestjs/common';
import { DemucsService } from './demucs.service';
import { DemucsController } from './demucs.controller';

@Module({
  controllers: [DemucsController],
  providers: [DemucsService]
})
export class DemucsModule {}
