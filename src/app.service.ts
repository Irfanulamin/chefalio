import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): any {
    return {
      message: 'Welcome to the Crumb API!',
      version: '1.0.0',
      description:
        'Crumb is a recipe management application that allows users to create, manage, and share their favorite recipes. The API provides endpoints for user authentication, recipe CRUD operations, and more.',
    };
  }
}
