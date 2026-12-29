import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { GenerateCatDraftDto } from './dto/generate-cat-draft.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('cat-draft')
  async generateCatDraft(@Body() dto: GenerateCatDraftDto) {
    const draft = await this.aiService.generateCatDraft(dto.description);

    return {
      message: 'Draft profil kucing berhasil dibuat.',
      data: draft,
    };
  }
}