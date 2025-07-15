import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Patch,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { User } from '../entities/user.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateExpenseDto } from './dto/create-expense.dto';
import {
  ApiBearerAuth,
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('Despesas')
@UseGuards(JwtAuthGuard)
@Controller('expense')
export class ExpenseController {
  constructor(private readonly expenseService: ExpenseService) {}

  @Post()
  @ApiOperation({
    summary: 'Cadastrar uma nova despesa',
    description:
      'Cria uma despesa vinculada ao usuário autenticado e envia um e-mail de notificação.',
  })
  @ApiResponse({ status: 201, description: 'Despesa criada com sucesso.' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        description: { type: 'string', example: 'Almoço de negócios' },
        date: { type: 'string', example: '2025-07-14' },
        value: { type: 'number', example: 120.0 },
      },
      required: ['description', 'date', 'value'],
    },
    examples: {
      exemplo: {
        summary: 'Exemplo de payload',
        value: {
          description: 'Almoço de negócios',
          date: '2025-07-14',
          value: 120.0,
        },
      },
    },
  })
  create(@Body() dto: CreateExpenseDto, @Request() req: { user: User }) {
    return this.expenseService.create(dto, req.user);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar todas as despesas do usuário autenticado',
    description:
      'Retorna todas as despesas cadastradas pelo usuário autenticado.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de despesas retornada com sucesso.',
  })
  findAll(@Request() req: { user: User }) {
    return this.expenseService.findAll(req.user);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Buscar uma despesa pelo ID',
    description: 'Retorna uma despesa específica do usuário autenticado.',
  })
  @ApiParam({ name: 'id', description: 'ID da despesa' })
  @ApiResponse({ status: 200, description: 'Despesa encontrada.' })
  @ApiResponse({
    status: 403,
    description:
      'Acesso negado. O usuário não tem permissão para acessar esta despesa.',
  })
  @ApiResponse({ status: 404, description: 'Despesa não encontrada.' })
  findOne(@Param('id') id: number, @Request() req: { user: User }) {
    return this.expenseService.findOne(Number(id), req.user);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar uma despesa',
    description: 'Atualiza os dados de uma despesa do usuário autenticado.',
  })
  @ApiParam({ name: 'id', description: 'ID da despesa' })
  @ApiBody({
    type: CreateExpenseDto,
    examples: {
      exemplo: {
        summary: 'Exemplo de payload para atualização',
        value: {
          description: 'Jantar com cliente',
          date: '2025-07-13',
          value: 200.0,
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Despesa atualizada com sucesso.' })
  update(
    @Param('id') id: number,
    @Body() dto: Partial<CreateExpenseDto>,
    @Request() req: { user: User },
  ) {
    return this.expenseService.update(Number(id), dto, req.user);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Remover uma despesa',
    description: 'Remove uma despesa do usuário autenticado.',
  })
  @ApiParam({ name: 'id', description: 'ID da despesa' })
  @ApiResponse({ status: 200, description: 'Despesa removida com sucesso.' })
  remove(@Param('id') id: number, @Request() req: { user: User }) {
    return this.expenseService.remove(Number(id), req.user);
  }
  @Delete('purge')
  @ApiOperation({
    summary: 'Remover todas as despesas (DEV)',
    description:
      'Remove todas as despesas do sistema. Uso restrito para manutenção/administração.',
  })
  @ApiResponse({
    status: 200,
    description: 'Todas as despesas foram removidas.',
  })
  purgeAll() {
    return this.expenseService.purgeAll();
  }
}
