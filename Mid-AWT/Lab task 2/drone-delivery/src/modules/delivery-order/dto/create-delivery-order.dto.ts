import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateDeliveryOrderDto {
  @IsString()
  @IsNotEmpty()
  packageName!: string;

  @IsString()
  @IsNotEmpty()
  destination!: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  weightKg!: number;

  @IsString()
  @IsNotEmpty()
  status!: string;
}
