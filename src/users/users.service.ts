
import {
  Injectable,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { User } from './schemas/user.schema.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async register(createUserDto: CreateUserDto) {

    const {
      name,
      email,
      password,
      phoneNumber,
      companyName,
      location,
      accountType,
    } = createUserDto;

    // Check existing email
    const existingUser = await this.userModel.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      // Save user in MongoDB
      const newUser = await this.userModel.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        phoneNumber: phoneNumber?.trim() ?? '',
        companyName: companyName?.trim() ?? '',
        location: location?.trim() ?? '',
        accountType: accountType ?? 'buyer',
        profileImage: 'default-profile.png',
        role: 'user',
        isVerified: false,
      });

      // Return user without password
      const userObject = newUser.toObject();

      const { password: _removedPassword, ...result } = userObject;

      return {
        message: 'Registration successful',
        user: result,
      };

    } catch (error) {
      // Handle duplicate email race condition
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException('Email already registered');
      }

      throw error;
    }
  }
}
