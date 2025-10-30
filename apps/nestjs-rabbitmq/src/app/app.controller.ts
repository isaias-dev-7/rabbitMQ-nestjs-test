import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientProxy } from '@nestjs/microservices';
import { ORDERS_SERVICE_RABBITMQ } from '../constant';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(ORDERS_SERVICE_RABBITMQ) private readonly client: ClientProxy
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @Post("order")
  createorder(@Body() order: any){
    this.client.emit('order-created', order);
    return { message: "Order send to rabbitmq", order };
  }
}
