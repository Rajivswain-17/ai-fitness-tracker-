package com.fitness.activityservice.config;

import jakarta.annotation.PostConstruct;
import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitAdmin;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMqconfig {

    @Value("${rabbitmq.exchange.name}")
    private String exchangeName;

    @Value("${rabbitmq.queue.name}")
    private String queueName;

    @Value("${rabbitmq.routing.key}")
    private String routingKey;

    @PostConstruct
    public void init() {
        System.out.println("============================================");
        System.out.println("🚀 RabbitMQ Config Initialized!");
        System.out.println("Exchange: " + exchangeName);
        System.out.println("Queue: " + queueName);
        System.out.println("Routing Key: " + routingKey);
        System.out.println("============================================");
    }

    // ✅ Queue
    @Bean
    public Queue activityQueue() {
        return new Queue(queueName, true);
    }

    // ✅ ONLY ONE Exchange (Direct)
    @Bean
    public DirectExchange activityExchange() {
        return new DirectExchange(exchangeName);
    }

    // ✅ Binding (DirectExchange)
    @Bean
    public Binding binding(Queue activityQueue, DirectExchange activityExchange) {
        return BindingBuilder
                .bind(activityQueue)
                .to(activityExchange)
                .with(routingKey);
    }

    // ✅ JSON Converter
    @Bean
    public MessageConverter messageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    // ✅ RabbitTemplate
    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(messageConverter());
        return template;
    }

    // ✅ RabbitAdmin (auto-create exchange/queue/binding)
    @Bean
    public RabbitAdmin rabbitAdmin(ConnectionFactory connectionFactory) {
        RabbitAdmin admin = new RabbitAdmin(connectionFactory);
        admin.initialize();
        return admin;
    }
}
