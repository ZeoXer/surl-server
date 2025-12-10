import { Test, TestingModule } from '@nestjs/testing';
import { UrlService } from './url.service';

describe('UrlService', () => {
  let service: UrlService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UrlService],
    }).compile();

    service = module.get<UrlService>(UrlService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('decimalToBase62', () => {
    it('should transform a number to a base62 string', () => {
      const originNumber = 425187665728;
      const transform = service.decimalToBase62(originNumber);
      console.log('Original Number:', originNumber);
      console.log('Shortened URL:', transform);
      expect(transform).toBeDefined();
      expect(transform).not.toBe(originNumber.toString());
    });
  });
});
