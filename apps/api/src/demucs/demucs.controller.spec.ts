import { Test, TestingModule } from '@nestjs/testing';
import { DemucsController } from './demucs.controller';
import { DemucsService } from './demucs.service';

describe('DemucsController', () => {
  let controller: DemucsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DemucsController],
      providers: [DemucsService],
    }).compile();

    controller = module.get<DemucsController>(DemucsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
