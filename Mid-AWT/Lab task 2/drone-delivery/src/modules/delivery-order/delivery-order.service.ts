import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { DeliveryOrder } from "./entities/delivery-order.entity";
import { CreateDeliveryOrderDto } from "./dto/create-delivery-order.dto";

@Injectable()
export class DeliveryOrderService {
  constructor(
    @InjectRepository(DeliveryOrder)
    private readonly repo: Repository<DeliveryOrder>,
  ) {}

  create(dto: CreateDeliveryOrderDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ order: { id: "ASC" } });
  }
}
