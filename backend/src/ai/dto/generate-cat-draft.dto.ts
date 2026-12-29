import { IsString, MaxLength, MinLength } from 'class-validator';

export class GenerateCatDraftDto {
  @IsString()
  @MinLength(10, { message: 'Deskripsi minimal 10 karakter.' })
  @MaxLength(1000, { message: 'Deskripsi maksimal 1000 karakter.' })
  description: string;
}