package com.fitness.activityservice;

import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class RabbitMQTest implements CommandLineRunner {

    private final RabbitTemplate rabbitTemplate;

    public RabbitMQTest(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println("========================================");
        System.out.println("🔍 Testing RabbitMQ Connection...");
        System.out.println("========================================");

        try {
            rabbitTemplate.execute(channel -> {
                System.out.println("✅ Successfully connected to RabbitMQ!");
                System.out.println("📍 Connection: " + channel.getConnection());
                return null;
            });
        } catch (Exception e) {
            System.err.println("❌ Failed to connect to RabbitMQ!");
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
        }

        System.out.println("========================================");
    }
}