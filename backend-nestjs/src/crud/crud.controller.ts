import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateUserDTO } from './dto/createUser.dto';
import { CrudService } from './crud.service';
import { error } from 'console';

@Controller('/crud')
export class CrudController {
  constructor(private readonly crudService: CrudService) {}

  @Get()
  async getAllUsers() {
    try {
      let users = this.crudService.getAllUser();
      return {
        success: true,
        message: ' All users successfully fetched',
        users,
      };
    } catch (error) {
      console.log(error);
    }
  }

  @Post()
  @HttpCode(201)
  async addUser(@Body() createUserDto: CreateUserDTO) {
    try {
      let newUser = this.crudService.createUser(createUserDto);
      console.log(newUser);
      return { success: true, message: 'user added', user: newUser };
    } catch (err) {
      console.log(error);
    }
  }

  @Get(':id')
  @HttpCode(200)
  async getUser(@Param('id', ParseIntPipe) id: number) {
    try {
      const fetchedUser = this.crudService.getUserById(id);
      return { success: true, message: 'user fetched', user: fetchedUser };
    } catch (error) {
      console.log(error);
    }
  }

  @Patch(':id')
  async updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto,
  ) {
    try {
      const user = this.crudService.updateUser(id, updateUserDto);
      return { success: true, message: 'user updated successfully', user };
    } catch (err) {
      console.log(err);
    }
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: number) {
    try {
      return this.crudService.deleteUser(id);
    } catch (error) {
      console.error(error);
    }
  }
}
