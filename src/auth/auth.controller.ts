import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBody } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({
    summary: 'Login',
    description: 'Realiza o login do usuário e retorna um token JWT.',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        email: { type: 'string', example: 'messi@onfly.com.br' },
        password: { type: 'string', example: '@InterMi4mi@' },
      },
      required: ['email', 'password'],
    },
    examples: {
      exemplo: {
        summary: 'Exemplo de payload',
        value: {
          email: 'messi@onfly.com.br',
          password: '@InterMi4mi@',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Login realizado com sucesso, retorna o token JWT.',
  })
  @ApiResponse({ status: 401, description: 'Credenciais inválidas.' })
  async login(@Body() body: { email: string; password: string }) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }
    return this.authService.login(user);
  }
}
