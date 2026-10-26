import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Drone } from "./entities/drone.entity";
import { DroneController } from "./drone.controller";
import { DroneService } from "./drone.service";

@Module({
  imports: [TypeOrmModule.forFeature([Drone])],
  controllers: [DroneController],
  providers: [DroneService],
})
export class DroneModule {}
