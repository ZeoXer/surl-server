import { Test, TestingModule } from '@nestjs/testing';
import { IdService } from './id.service';

describe('IdService', () => {
  let service: IdService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdService],
    }).compile();

    service = module.get<IdService>(IdService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('generateId', () => {
    it('should generate a valid ID', () => {
      for (let i = 0; i < 10; i++) {
        const id = service.generateId();
        console.log('Generated ID:', id, 'id length:', id.binary.length);
        expect(id.binary).toMatch(/^[01]{48}$/);
        expect(id.binary.length).toBe(48);
      }
    });
  });
});
