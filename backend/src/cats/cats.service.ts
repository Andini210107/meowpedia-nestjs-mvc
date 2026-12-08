import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCatDto): Promise<Cat> {
    const duplicate = await this.prisma.cat.findFirst({
      where: {
        name: {
          equals: dto.name,
          mode: 'insensitive',
        },
      },
    });

    if (duplicate) {
      throw new ConflictException('Nama kucing sudah tersedia');
    }

    try {
      return await this.prisma.cat.create({
        data: dto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Nama kucing sudah tersedia');
      }
      throw error;
    }
  }

  async findAll(): Promise<Cat[]> {
    return this.prisma.cat.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number): Promise<Cat> {
    const cat = await this.prisma.cat.findUnique({
      where: { id },
    });

    if (!cat) {
      throw new NotFoundException(
        `Kucing dengan ID ${id} tidak ditemukan`,
      );
    }

    return cat;
  }

  async update(id: number, dto: UpdateCatDto): Promise<Cat> {
    await this.findOne(id);

    if (dto.name !== undefined) {
      const duplicate = await this.prisma.cat.findFirst({
        where: {
          id: { not: id },
          name: {
            equals: dto.name,
            mode: 'insensitive',
          },
        },
      });

      if (duplicate) {
        throw new ConflictException('Nama kucing sudah digunakan');
      }
    }

    try {
      return await this.prisma.cat.update({
        where: { id },
        data: dto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Nama kucing sudah digunakan');
      }
      throw error;
    }
  }

  async remove(id: number): Promise<Cat> {
    await this.findOne(id);

    return this.prisma.cat.delete({
      where: { id },
    });
  }
}