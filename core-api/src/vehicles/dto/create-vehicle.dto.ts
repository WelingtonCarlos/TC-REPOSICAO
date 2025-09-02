import { IsEnum, IsInt, IsPositive, IsString, Min } from 'class-validator';

export enum VehicleStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export class CreateVehicleDto {
  @IsString() brand!: string;
  @IsString() model!: string;
  @IsInt() @Min(1900) year!: number;
  @IsString() color!: string;
  @IsInt() @IsPositive() priceCents!: number;
  @IsEnum(VehicleStatus) status: VehicleStatus = VehicleStatus.ACTIVE;
}
