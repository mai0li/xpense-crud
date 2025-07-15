import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBody } from '@nestjs/swagger';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';

@ApiTags('Usuários')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Registrar novo usuário',
    description: 'Cria um novo usuário no sistema.',
  })
  @ApiBody({
    type: CreateUserDto,
    examples: {
      exemplo: {
        summary: 'Exemplo de payload',
        value: {
          name: 'Vinicius de Oliveira Junior',
          email: 'vinijr@onfly.com.br',
          password: '@RealMadr1d@',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Usuário criado com sucesso.' })
  @ApiResponse({ status: 400, description: 'E-mail já cadastrado.' })
  async register(@Body() createUserDto: CreateUserDto) {
    const exists = await this.userService.findByEmail(createUserDto.email);
    if (exists) {
      throw new BadRequestException('E-mail já cadastrado');
    }
    const user = await this.userService.create(createUserDto);
    const result = user ?? {};
    return result;
  }

  @Post('purge')
  @ApiOperation({
    summary: 'Limpar usuários (DEV)',
    description: 'Remove todos os usuários do bd.',
  })
  @ApiResponse({
    status: 201,
    description: 'Todos os usuários foram removidos.',
  })
  async purge() {
    await this.userService.purge();
    return { message: 'Todos os usuários foram removidos.' };
  }
}
