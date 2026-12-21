import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { Can } from '@nestjs/authorization';
import { ApiParam } from '@nestjs/swagger';
import { CreateNotificationDto } from './dtos/create-notification.dto.js';
import { UpdateNotificationDto } from './dtos/update-notification.dto.js';
import { NotificationIdParamsDto } from './dtos/notification-id-params.dto.js';
import { NotificationsPolicy } from './notifications.policy.js';
import { NotificationsService } from './notifications.service.js';

@Controller('notifications')
export class NotificationsController {
  constructor(private notificationsService: NotificationsService) {}

  @Post()
  @Can(NotificationsPolicy, 'create')
  create(@Body() body: CreateNotificationDto) {
    return this.notificationsService.create(body);
  }

  @Get()
  @Can(NotificationsPolicy, 'list')
  findAll() {
    return this.notificationsService.findAll();
  }

  @Get(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @Can(NotificationsPolicy, 'view')
  findOne(@Param() { id }: NotificationIdParamsDto) {
    return this.notificationsService.findOne(id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @Can(NotificationsPolicy, 'update')
  update(
    @Param() { id }: NotificationIdParamsDto,
    @Body() body: UpdateNotificationDto,
  ) {
    return this.notificationsService.update(id, body);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', format: 'uuid' })
  @Can(NotificationsPolicy, 'remove')
  remove(@Param() { id }: NotificationIdParamsDto) {
    return this.notificationsService.remove(id);
  }
}
