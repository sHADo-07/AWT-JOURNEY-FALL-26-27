import { Body, Controller, Get, Post } from "@nestjs/common";
import { ValidationPipe } from "@/common/pipes";
import { DeliveryOrderService } from "./delivery-order.service";
import { CreateDeliveryOrderDto } from "./dto/create-delivery-order.dto";

@Controller("delivery-orders")
export class DeliveryOrderController {
  constructor(private readonly deliveryOrderService: DeliveryOrderService) {}

  @Post()
  create(@Body(new ValidationPipe()) dto: CreateDeliveryOrderDto) {
    return this.deliveryOrderService.create(dto);
  }

  @Get()
  findAll() {
    return this.deliveryOrderService.findAll();
  }
}
