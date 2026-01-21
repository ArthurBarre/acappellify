import { Test, TestingModule } from '@nestjs/testing';
import { DemucsService } from './demucs.service';

describe('DemucsService', () => {
  let service: DemucsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DemucsService],
    }).compile();

    service = module.get<DemucsService>(DemucsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
