import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern('order-created')
  sendOrderCreatedEmail(@Payload() order: any){
    console.log('[Notification-Service] sending order created email', order);
  }

  @MessagePattern('payment-succeed')
  sendPaymentSucceedEmail(@Payload() order: any){
    console.log('[Notification-Service] sending payment succeed email', order);
  }
}
