import { Injectable, OnModuleInit } from "@nestjs/common";
import { ChannelSender, NotificationChannel } from "./notification-channel.js";
import type { Channel } from '../notification.js';
import { DiscoveryService } from "@nestjs/core";

@Injectable()
export class NotificationChannelsRegistry implements OnModuleInit {
    private channels = new Map<Channel, ChannelSender>();

    constructor(private discoveryService: DiscoveryService) { }

    onModuleInit() {
        for (const wrapper of this.discoveryService.getProviders({ metadataKey: NotificationChannel.KEY })) {
            const name = this.discoveryService.getMetadataByDecorator(NotificationChannel, wrapper);
            if (!name) continue;
            this.channels.set(name, wrapper.instance);
        }
    }

    get(name: Channel) {
        const channel = this.channels.get(name);
        if (!channel) throw new Error(`No sender registered for channel "${name}"`);
        return channel;
    }
}