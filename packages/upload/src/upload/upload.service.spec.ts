import { vi } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { UploadService } from './upload.service';
import { ConfigService } from '@nestjs/config';
import { UploadType } from './enums/upload-type.enum';
import { UploadServiceFactory } from './factories/upload.factory';
import { UploadProvider } from './utils/upload.constants';
import { InputProcessorService } from './services/input-processor.service';
import { FileValidatorService } from './services/file-validator.service';
import { CdnService } from './services/cdn.service';
import { UploadQueueService } from './services/upload-queue.service';
import { Readable } from 'stream';

vi.mock('./factories/upload.factory');

describe('UploadService', () => {
  let service: UploadService;

  const mockConfigService = {
    get: jest.fn((key: string) => {
      if (key === 'UPLOAD_PROVIDER') return UploadProvider.CLOUDINARY;
      if (key === 'CLOUDINARY_CLOUD_NAME') return 'test-cloud';
      if (key === 'CLOUDINARY_API_KEY') return 'test-key';
      if (key === 'CLOUDINARY_API_SECRET') return 'test-secret';
      return null;
    }),
    internalConfig: {
      UPLOAD_PROVIDER: UploadProvider.CLOUDINARY,
      CLOUDINARY_CLOUD_NAME: 'test-cloud',
      CLOUDINARY_API_KEY: 'test-key',
      CLOUDINARY_API_SECRET: 'test-secret',
    },
  };

  const mockCloudinary = {
    uploader: {
      upload_stream: jest.fn(),
      upload: jest.fn(),
      upload_large: jest.fn(),
    },
  };

  beforeEach(async () => {
    (UploadServiceFactory.create as jest.Mock).mockReturnValue(mockCloudinary);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UploadService,
        InputProcessorService,
        FileValidatorService,
        CdnService,
        {
          provide: UploadQueueService,
          useValue: { enqueue: jest.fn() },
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<UploadService>(UploadService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should initialize with Cloudinary strategy by default', () => {
    expect(UploadServiceFactory.create).toHaveBeenCalled();
  });

  it('should validate file extension correctly', () => {
    expect(() => (service as any).validatorService.validateFile('test.jpg', UploadType.IMAGE)).not.toThrow();
    expect(() => (service as any).validatorService.validateFile('test.exe', UploadType.IMAGE)).toThrow();
    expect(() => (service as any).validatorService.validateFile('test.glb', UploadType.MODEL3D)).not.toThrow();
    expect(() => (service as any).validatorService.validateFile('test.fbx', UploadType.MODEL3D)).not.toThrow();
    expect(() => (service as any).validatorService.validateFile('test.exe', UploadType.MODEL3D)).toThrow();
  });

  it('should validate file size correctly', () => {
    const limit = 5 * 1024 * 1024; // 5MB
    expect(() => (service as any).validatorService.validateFile('test.jpg', UploadType.IMAGE, limit - 100)).not.toThrow();
    expect(() => (service as any).validatorService.validateFile('test.jpg', UploadType.IMAGE, limit + 100)).toThrow();
  });

  describe('Core Upload Methods', () => {
    const mockFile = {
      get stream() {
        return Readable.from(['mock-data']);
      },
      filename: 'test.jpg',
    };

    it('should upload image core successfully', async () => {
      mockCloudinary.uploader.upload.mockImplementation((file, opts, cb) => {
        cb(null, { secure_url: 'http://test.com/img.jpg', bytes: 100, public_id: 'img' });
      });

      const result = await service.uploadImageCore(mockFile);
      expect(result.url).toBe('http://test.com/img.jpg');
      expect(result.type).toBe(UploadType.IMAGE);
    });

    it('should upload video core successfully', async () => {
      // In tests, file size is < 5MB, so it falls back to standard upload inside uploadLarge.
      mockCloudinary.uploader.upload.mockImplementation((file, opts, cb) => {
        cb(null, { secure_url: 'http://test.com/vid.mp4', bytes: 1000, public_id: 'vid', duration: 10 });
      });

      const result = await service.uploadVideoCore({ ...mockFile, filename: 'test.mp4' });
      expect(result.type).toBe(UploadType.VIDEO);
      expect(result.duration).toBe(10);
    });

    it('should upload audio core successfully', async () => {
      mockCloudinary.uploader.upload.mockImplementation((file, opts, cb) => {
        cb(null, { secure_url: 'http://test.com/aud.mp3', bytes: 500, public_id: 'aud', duration: 5 });
      });

      const result = await service.uploadAudioCore({ ...mockFile, filename: 'test.mp3' });
      expect(result.type).toBe(UploadType.AUDIO);
    });

    it('should upload raw file core successfully', async () => {
      mockCloudinary.uploader.upload.mockImplementation((file, opts, cb) => {
        cb(null, { secure_url: 'http://test.com/file.pdf', bytes: 200, public_id: 'file' });
      });

      const result = await service.uploadFileCore({ ...mockFile, filename: 'test.pdf' });
      expect(result.type).toBe(UploadType.FILE);
    });

    it('should upload 3D model core successfully', async () => {
      mockCloudinary.uploader.upload.mockImplementation((file, opts, cb) => {
        cb(null, { secure_url: 'http://test.com/model.glb', bytes: 5000, public_id: 'model' });
      });

      const result = await service.uploadModel3dCore({ ...mockFile, filename: 'test.glb' });
      expect(result.type).toBe(UploadType.MODEL3D);
      expect(result.url).toContain('model.glb');
    });
  });

  describe('Delete Methods', () => {
    it('should delete image successfully', async () => {
      const mockDeleteStrategy = {
        delete: jest.fn().mockResolvedValue({ result: 'ok' }),
      };
      (service as any).deleteStrategy = mockDeleteStrategy;

      await expect(service.deleteImage('https://res.cloudinary.com/demo/image/upload/v1/sample.jpg')).resolves.not.toThrow();
      expect(mockDeleteStrategy.delete).toHaveBeenCalled();
    });
  });
});
