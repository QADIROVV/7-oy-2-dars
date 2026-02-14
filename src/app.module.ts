import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { ConfigModule } from "@nestjs/config";
import { SequelizeModule } from "@nestjs/sequelize";
import { Auth } from "./auth/entities/auth.entity";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ".env",
      isGlobal: true,
    }),

    SequelizeModule.forRoot({
      dialect: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || "postgres",
      password: String(process.env.DB_PASS),
      database: String(process.env.DB_NAME),
      autoLoadModels: true,
      models: [Auth],
      synchronize: true,
      logging: false,
    }),

    AuthModule,
  ],
})
export class AppModule {}
