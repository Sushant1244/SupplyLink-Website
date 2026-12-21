
import {
  IsString,
  IsEmail,
  MinLength,
  MaxLength,
  IsIn,
  ValidateIf,
} from 'class-validator';

export class CreateUserDto {

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(30)
  phoneNumber?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(100)
  companyName?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @MaxLength(200)
  location?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsIn(['buyer', 'supplier'])
  accountType?: 'buyer' | 'supplier';
}
