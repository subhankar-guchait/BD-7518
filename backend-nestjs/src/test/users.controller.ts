import { Controller, Get, Inject, Ip } from '@nestjs/common';
import { UsersStore } from './users.store';

@Controller('/test')
export class UsersController {
  constructor(@Inject('STORE') private store: UsersStore) {
    console.log(this.store);
  }

  @Get()
  getUsers(@Ip() ip: string) {
    return { success: true, message: `your ip is: ${ip}` };
  }
}
