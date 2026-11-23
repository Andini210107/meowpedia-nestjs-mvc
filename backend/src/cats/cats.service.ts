import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';
import { Cat } from './entities/cat.entity';

@Injectable()
export class CatsService {
  private cats: Cat[] = [
  {
    id: 1,
    name: 'Persia',
    scientificName: 'Felis catus',
    origin: 'Iran',
    description: 'Si kalem berbulu lebat yang suka suasana nyaman.',
    lifespan: 15,
  },
  {
    id: 2,
    name: 'Maine Coon',
    scientificName: 'Felis catus',
    origin: 'United States',
    description: 'Badan besar, hati lembut, dan senang menemani.',
    lifespan: 13,
  },
  {
    id: 3,
    name: 'Bengal',
    scientificName: 'Felis catus',
    origin: 'United States',
    description: 'Petualang cerdas yang butuh banyak stimulasi.',
    lifespan: 14,
  },
  {
    id: 4,
    name: 'Kucing Domestik',
    scientificName: 'Felis catus',
    origin: 'Beragam',
    description: 'Teman setia dengan karakter yang beragam.',
    lifespan: 15,
  },
];

private nextId = 5;

  create(dto: CreateCatDto): Cat {
    const duplicate = this.cats.find(
      (cat) => cat.name.toLowerCase() === dto.name.toLowerCase(),
    );

    if (duplicate) {
      throw new ConflictException('Nama kucing sudah tersedia');
    }

    const newCat: Cat = {
      id: this.nextId++,
      ...dto,
    };

    this.cats.push(newCat);
    return newCat;
  }

  findAll(): Cat[] {
    return this.cats;
  }

  findOne(id: number): Cat {
    const cat = this.cats.find((item) => item.id === id);

    if (!cat) {
      throw new NotFoundException(`Kucing dengan ID ${id} tidak ditemukan`);
    }

    return cat;
  }

  update(id: number, dto: UpdateCatDto): Cat {
    const cat = this.findOne(id);

    if (
      dto.name !== undefined &&
    this.cats.some(
      (item) =>
        item.id !== id &&
        item.name.toLowerCase() === dto.name!.toLowerCase(),
    )
    ) {
      throw new ConflictException('Nama kucing sudah digunakan');
    }

    Object.assign(cat, dto);
    return cat;
  }

  remove(id: number): Cat {
    const cat = this.findOne(id);
    this.cats = this.cats.filter((item) => item.id !== id);
    return cat;
  }
}