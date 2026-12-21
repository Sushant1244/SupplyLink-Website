
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {

  @Prop({
    required: true,
    trim: true,
  })
  name: string;

  @Prop({
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  })
  email: string;

  @Prop({
    required: true,
    select: false,
  })
  password: string;

  @Prop({
    trim: true,
    default: '',
  })
  phoneNumber: string;

  @Prop({
    trim: true,
    default: '',
  })
  companyName: string;

  @Prop({
    trim: true,
    default: '',
  })
  location: string;

  @Prop({
    required: true,
    enum: ['buyer', 'supplier'],
    default: 'buyer',
  })
  accountType: string;

  @Prop({
    required: true,
    default: 'default-profile.png',
  })
  profileImage: string;

  @Prop({
    required: true,
    enum: ['user', 'admin'],
    default: 'user',
  })
  role: string;

  @Prop({
    required: true,
    default: false,
  })
  isVerified: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
