import { vi } from 'vitest';
import { Test, TestingModule } from '@nestjs/testing';
import { UploadNotificationController } from './upload-notification.controller';
import { UploadJobService } from '../services/upload-job.service';
import { take, firstValueFrom } from 'rxjs';

describe('UploadNotificationController', () => {
  let controller: UploadNotificationController;
  let jobService: any;

  beforeEach(async () => {
    jobService = {
      addObserver: vi.fn(),
      getJob: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UploadNotificationController],
      providers: [
        {
          provide: UploadJobService,
          useValue: jobService,
        },
      ],
    }).compile();

    controller = module.get<UploadNotificationController>(UploadNotificationController);
  });

  it('should register itself as an observer in the constructor', () => {
    expect(jobService.addObserver).toHaveBeenCalledWith(controller);
  });

  it('should pipe progress events to stream', async () => {
    const eventPromise = firstValueFrom(
      controller.streamJobProgress('job_stream_123').pipe(take(1)),
    );

    // Simulate event trigger
    controller.onJobProgress('job_stream_123', 45);

    const event = await eventPromise;
    expect(event.data).toEqual({
      type: 'progress',
      progress: 45,
    });
  });

  it('should not allow event data.type to overwrite SSE event type', async () => {
    const completedPromise = firstValueFrom(
      controller.streamJobProgress('job_stream_456').pipe(take(1)),
    );

    controller.onJobCompleted('job_stream_456', {
      url: 'https://cdn.example.com/v.mp4',
      type: 'video',
    });

    const completedEvent = await completedPromise;
    expect(completedEvent.data).toEqual({
      url: 'https://cdn.example.com/v.mp4',
      type: 'completed',
      uploadType: 'video',
    });
  });
});
