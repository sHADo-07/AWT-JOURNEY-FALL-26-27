import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Drone } from "./entities/drone.entity";
import { CreateDroneDto } from "./dto/create-drone.dto";

@Injectable()
export class DroneService {
  constructor(
    @InjectRepository(Drone)
    private readonly repo: Repository<Drone>,
  ) {}

  create(dto: CreateDroneDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ order: { id: "ASC" } });
  }
}
