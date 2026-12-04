import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ReservationsService } from './reservations.service';
import {
  PaymentOption,
  PaymentStatus,
  Reservation,
  ReservationStatus,
} from './schemas/reservation.schema';
import { VehiclesService } from '../vehicles/vehicles.service';
import { VehicleStatus } from '../vehicles/schemas/vehicle.schema';
import { HoldsService } from '../holds/holds.service';
import { MailService } from '../mail/mail.service';

describe('ReservationsService', () => {
  let service: ReservationsService;

  const mockReservationModel = {
    findOne: jest.fn(),
    create: jest.fn(),
    find: jest.fn(),
    findById: jest.fn(),
  };

  const mockVehiclesService = {
    findOne: jest.fn(),
  };

  const mockHoldsService = {
    hasConflict: jest.fn(),
    release: jest.fn(),
  };

  const mockMailService = {
    sendReservationConfirmed: jest.fn(),
    sendReservationCancelled: jest.fn(),
  };

  const vehicleId = new Types.ObjectId().toString();
  const userId = new Types.ObjectId().toString();
  const holdId = new Types.ObjectId().toString();

  const availableVehicle = {
    _id: vehicleId,
    name: 'Peugeot 208',
    status: VehicleStatus.DISPONIBLE,
    isActive: true,
    pricePerDay: 119,
    depositAmount: 500,
  };

  const baseDto = {
    vehicleId,
    pickupLocation: 'Tunis Carthage Airport',
    dropoffLocation: 'Sousse Agency',
    pickupDate: '2026-07-10T10:00:00.000Z',
    dropoffDate: '2026-07-13T10:00:00.000Z',
    driverAge: 26,
    paymentOption: PaymentOption.MOITIE,
    holdId,
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReservationsService,
        {
          provide: getModelToken(Reservation.name),
          useValue: mockReservationModel,
        },
        { provide: VehiclesService, useValue: mockVehiclesService },
        { provide: HoldsService, useValue: mockHoldsService },
        { provide: MailService, useValue: mockMailService },
      ],
    }).compile();

    service = module.get<ReservationsService>(ReservationsService);
  });

  describe('create', () => {
    it('rejects reservation when vehicle is unavailable', async () => {
      mockVehiclesService.findOne.mockResolvedValue({
        ...availableVehicle,
        status: VehicleStatus.MAINTENANCE,
      });

      await expect(service.create(baseDto, userId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('rejects reservation when dropoffDate is not after pickupDate', async () => {
      mockVehiclesService.findOne.mockResolvedValue(availableVehicle);

      await expect(
        service.create(
          {
            ...baseDto,
            dropoffDate: baseDto.pickupDate,
          },
          userId,
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('rejects reservation when a confirmed booking overlaps', async () => {
      mockVehiclesService.findOne.mockResolvedValue(availableVehicle);
      mockReservationModel.findOne.mockResolvedValue({ _id: 'existing-res' });

      await expect(service.create(baseDto, userId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('rejects reservation when an active hold overlaps', async () => {
      mockVehiclesService.findOne.mockResolvedValue(availableVehicle);
      mockReservationModel.findOne.mockResolvedValue(null);
      mockHoldsService.hasConflict.mockResolvedValue(true);

      await expect(service.create(baseDto, userId)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('calculates 19% TVA, 50% deposit for moitie option, and releases hold', async () => {
      mockVehiclesService.findOne.mockResolvedValue(availableVehicle);
      mockReservationModel.findOne.mockResolvedValue(null);
      mockHoldsService.hasConflict.mockResolvedValue(false);

      const createdRecord = {
        populate: jest.fn().mockResolvedValue({ id: 'res-1' }),
      };
      mockReservationModel.create.mockResolvedValue(createdRecord);

      const result = await service.create(baseDto, userId);

      expect(result).toEqual({ id: 'res-1' });
      expect(mockReservationModel.create).toHaveBeenCalledWith(
        expect.objectContaining({
          totalDays: 3,
          subtotalHT: 300,
          tva: 57,
          totalTTC: 357,
          requiredDepositPercentage: 50,
          requiredDepositAmount: 178.5,
          amountPaid: 0,
          remainingBalance: 357,
          paymentStatus: PaymentStatus.PENDING,
          status: ReservationStatus.RECU,
        }),
      );
      expect(mockHoldsService.release).toHaveBeenCalledWith(holdId);
    });
  });

  describe('findOne', () => {
    it('throws NotFoundException when reservation does not exist', async () => {
      mockReservationModel.findById.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            exec: jest.fn().mockResolvedValue(null),
          }),
        }),
      });

      await expect(service.findOne('missing-id', userId, 'customer')).rejects.toThrow(
        NotFoundException,
      );
    });

    it('forbids non-admin user from viewing another user reservation', async () => {
      const otherUserId = new Types.ObjectId().toString();
      mockReservationModel.findById.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            exec: jest.fn().mockResolvedValue({
              _id: 'res-1',
              user: otherUserId,
            }),
          }),
        }),
      });

      await expect(service.findOne('res-1', userId, 'customer')).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('allows admin to view any reservation', async () => {
      const doc = { _id: 'res-1', user: new Types.ObjectId().toString() };
      mockReservationModel.findById.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          populate: jest.fn().mockReturnValue({
            exec: jest.fn().mockResolvedValue(doc),
          }),
        }),
      });

      await expect(service.findOne('res-1', userId, 'admin')).resolves.toEqual(doc);
    });
  });
});
