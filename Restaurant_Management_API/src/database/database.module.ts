import { Module } from '@nestjs/common';
import { databaseProviders } from './provider/database.provide';

@Module({
    providers: [...databaseProviders],
    exports: [...databaseProviders],
})
export class DatabaseModule { }