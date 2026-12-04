import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { BadRequestException } from '@nestjs/common';
import { Types } from 'mongoose';
import { HoldsService } from './holds.service';
import { Hold } from './schemas/hold.schema';

describe('HoldsService', () => {
  let service: HoldsService;

  const mockHoldModel = {
    findOne: jest.fn(),
    create: jest.fn(),
    findByIdAndDelete: jest.fn(),
  };

  const vehicleId = new Types.ObjectId().toString();

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HoldsService,
        {
          provide: getModelToken(Hold.name),
          useValue: mockHoldModel,
        },
      ],
    }).compile();

    service = module.get<HoldsService>(HoldsService);
  });

  it('rejects hold creation when dropoffDate is before or equal to pickupDate', async () => {
    await expect(
      service.create(
        {
          vehicleId,
          pickupDate: '2026-08-10T10:00:00.000Z',
          dropoffDate: '2026-08-09T10:00:00.000Z',
        },
        null,
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('creates an active hold when no overlap exists', async () => {
    mockHoldModel.findOne.mockReturnValue({
      lean: jest.fn().mockResolvedValue(null),
    });
    mockHoldModel.create.mockImplementation((payload) => Promise.resolve(payload));

    const hold = await service.create(
      {
        vehicleId,
        pickupDate: '2026-08-10T10:00:00.000Z',
        dropoffDate: '2026-08-12T10:00:00.000Z',
      },
      null,
    );

    expect(hold.vehicle).toBeInstanceOf(Types.ObjectId);
    expect(hold.expiresAt).toBeInstanceOf(Date);
    expect(hold.expiresAt.getTime()).toBeGreaterThan(Date.now());
  });

  it('rejects hold creation when an overlapping hold exists', async () => {
    mockHoldModel.findOne.mockReturnValue({
      lean: jest.fn().mockResolvedValue({ _id: 'existing-hold' }),
    });

    await expect(
      service.create(
        {
          vehicleId,
          pickupDate: '2026-08-10T10:00:00.000Z',
          dropoffDate: '2026-08-12T10:00:00.000Z',
        },
        null,
      ),
    ).rejects.toThrow('Ce véhicule est temporairement réservé pour ces dates.');
  });

  it('releases a hold by id', async () => {
    const holdId = new Types.ObjectId().toString();
    mockHoldModel.findByIdAndDelete.mockResolvedValue(null);

    await service.release(holdId);
    expect(mockHoldModel.findByIdAndDelete).toHaveBeenCalledWith(holdId);
  });
});
