import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PostgresDatabaseProviderModule } from "@/providers/database/postgres/provider.module";
import { AppController } from "@/src/app.controller";
import { AppService } from "@/src/app.service";
import global_config from "@/config/global_config";
import { DroneModule } from "@/modules/drone/drone.module";
import { CustomerModule } from "@/modules/customer/customer.module";
import { DeliveryOrderModule } from "@/modules/delivery-order/delivery-order.module";

@Module({
  imports: [
    PostgresDatabaseProviderModule,
    DroneModule,
    CustomerModule,
    DeliveryOrderModule,

    ConfigModule.forRoot({
      isGlobal: true,
      load: [],
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [global_config],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
