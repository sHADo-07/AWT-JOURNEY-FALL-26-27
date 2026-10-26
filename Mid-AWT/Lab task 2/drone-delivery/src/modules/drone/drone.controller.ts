import { Body, Controller, Get, Post } from "@nestjs/common";
import { ValidationPipe } from "@/common/pipes";
import { DroneService } from "./drone.service";
import { CreateDroneDto } from "./dto/create-drone.dto";

@Controller("drones")
export class DroneController {
  constructor(private readonly droneService: DroneService) {}

  @Post()
  create(@Body(new ValidationPipe()) dto: CreateDroneDto) {
    return this.droneService.create(dto);
  }

  @Get()
  findAll() {
    return this.droneService.findAll();
  }
}
