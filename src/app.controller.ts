import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('Healthcheck')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({
    summary: 'Healthcheck',
    description: 'Endpoint para verificação de status da API.',
  })
  @ApiResponse({ status: 200, description: 'API está online.' })
  getHello(): string {
    return this.appService.getHello();
  }
}
