import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateDroneDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  model!: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  maxPayloadKg!: number;

  @IsInt()
  @Min(0)
  @IsNotEmpty()
  batteryCapacity!: number;
}
