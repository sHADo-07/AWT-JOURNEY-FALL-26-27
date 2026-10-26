import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DeliveryOrder } from "./entities/delivery-order.entity";
import { DeliveryOrderController } from "./delivery-order.controller";
import { DeliveryOrderService } from "./delivery-order.service";

@Module({
  imports: [TypeOrmModule.forFeature([DeliveryOrder])],
  controllers: [DeliveryOrderController],
  providers: [DeliveryOrderService],
})
export class DeliveryOrderModule {}
