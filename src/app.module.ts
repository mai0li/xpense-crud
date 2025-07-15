import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { User } from './entities/user.entity';
import { Expense } from './entities/expense.entity';
import { AuthModule } from './auth/auth.module';
import { ExpenseModule } from './expense/expense.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: process.env.DB_TYPE === 'postgres' ? 'postgres' : 'sqlite',
      database:
        process.env.DB_TYPE === 'postgres'
          ? process.env.DB_NAME
          : 'xpense.sqlite',
      host:
        process.env.DB_TYPE === 'postgres' ? process.env.DB_HOST : undefined,
      port:
        process.env.DB_TYPE === 'postgres' && process.env.DB_PORT
          ? parseInt(process.env.DB_PORT)
          : undefined,
      username:
        process.env.DB_TYPE === 'postgres' ? process.env.DB_USER : undefined,
      password:
        process.env.DB_TYPE === 'postgres'
          ? process.env.DB_PASSWORD
          : undefined,
      entities: [User, Expense],
      synchronize: true, // Usar migrations em produção!
    }),
    TypeOrmModule.forFeature([User, Expense]),
    AuthModule,
    ExpenseModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
