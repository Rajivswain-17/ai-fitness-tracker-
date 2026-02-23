package com.fitness.aiservice.service;

import com.fitness.aiservice.model.Activity;
import com.fitness.aiservice.model.Recommendation;
import com.fitness.aiservice.repository.RecommendationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityMessageListener {

    private final ActivityAIService activityAIService;
    private final RecommendationRepository recommendationRepository;  // ADD THIS

    @RabbitListener(queues = "${rabbitmq.queue.name}")
    public void handleActivityMessage(Activity activity) {
        log.info("Received activity for processing: {}", activity.getId());

        try {
            // Generate recommendation
            Recommendation recommendation = activityAIService.generateRecommendation(activity);

            // SAVE TO DATABASE - THIS IS MISSING!
            Recommendation savedRecommendation = recommendationRepository.save(recommendation);

            log.info("✅ Saved recommendation to database: {}", savedRecommendation.getId());

        } catch (Exception e) {
            log.error("❌ Failed to process activity: {}", activity.getId(), e);
        }
    }
}