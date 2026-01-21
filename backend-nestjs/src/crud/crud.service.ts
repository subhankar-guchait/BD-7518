import {
  Body,
  Injectable,
  Param,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDTO } from './dto/createUser.dto';

export interface User {
  id: number;
  name: string;
  age: number;
}

@Injectable()
export class CrudService {
  private USERS: User[] = [];

  getAllUser() {
    try {
      console.log('test');
      console.log(this.USERS);
      return this.USERS;
    } catch (err) {
      console.error(err);
      throw new Error('getting all user failed');
    }
  }

  createUser(@Body() createUserDto: CreateUserDTO) {
    try {
      console.log(createUserDto);
      let id = 0;
      const lastUser = this.USERS[this.USERS?.length - 1];
      id = lastUser ? lastUser.id + 1 : 1;
      const newUser: User = { ...createUserDto, id };
      this.USERS.push(newUser);
      return newUser;
    } catch (err) {
      console.error(err);
      throw new Error('create user failed');
    }
  }

  getUserById(@Param('id', ParseIntPipe) id: number) {
    try {
      const fetchedUser = this.USERS.find((u) => u.id === +id);

      if (!fetchedUser) {
        throw new NotFoundException({
          success: false,
          message: `users with ${id} not found`,
        });
      }

      return fetchedUser;
    } catch (error) {
      console.error(error);
      throw new Error('getting user failed');
    }
  }

  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto) {
    try {
      let userIndex = this.USERS.findIndex((u) => u.id == id);
      if (userIndex === -1) {
        throw new NotFoundException({
          success: false,
          message: `users with ${id} not found`,
        });
      }

      let previousUser = this.USERS[userIndex];

      let user = { id: +id };

      if (updateUserDto.name) {
        previousUser.name = updateUserDto.name;
      }

      if (updateUserDto.age) {
        previousUser.age = updateUserDto.age;
      }

      this.USERS[userIndex] = previousUser;

      return user;
    } catch (error) {
      console.error(error);
      throw new Error('update user failed');
    }
  }

  deleteUser(@Param('id', ParseIntPipe) id: number) {
    try {
      let userIndex = this.USERS.findIndex((u) => u.id == id);

      if (userIndex === -1) {
        throw new NotFoundException({
          success: false,
          message: 'user not found',
        });
      }

      this.USERS.splice(userIndex, 1);

      return { success: true, message: 'user deleted  successfully' };
    } catch (error) {
      console.error(error);
      throw new Error('deleting user failed');
    }
  }
}
