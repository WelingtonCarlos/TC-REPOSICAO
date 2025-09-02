import { IsString, Length } from 'class-validator';

export class CreateSaleDto {
  @IsString() vehicleId!: string;
  @IsString() @Length(11, 11) buyerCpf!: string; // enviar somente dígitos
}
