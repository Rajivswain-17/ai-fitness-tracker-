package com.fitness.aiservice.service;

import com.fitness.aiservice.model.Activity;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.aiservice.model.Recommendation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class ActivityAIService {

    private final GroqService groqService;
    private final ObjectMapper objectMapper;

    // ================= PUBLIC API =================
    public Recommendation generateRecommendation(Activity activity) {
        String prompt = createPromptForActivity(activity);
        String aiResponse = groqService.getAnswer(prompt);

        log.info("RAW AI RESPONSE: {}", aiResponse);

        return processAiResponse(activity, aiResponse);
    }

    // ================= AI RESPONSE PARSER =================
    private Recommendation processAiResponse(Activity activity, String aiResponse) {
        try {
            JsonNode rootNode = objectMapper.readTree(aiResponse);

            JsonNode choicesNode = rootNode.path("choices");
            if (!choicesNode.isArray() || choicesNode.isEmpty()) {
                throw new IllegalStateException("AI response missing choices array");
            }

            String content = choicesNode.get(0)
                    .path("message")
                    .path("content")
                    .asText();

            if (content == null || content.isBlank()) {
                throw new IllegalStateException("AI content is empty");
            }

            JsonNode contentJson = objectMapper.readTree(content);

            JsonNode analysisNode = contentJson.path("analysis");

            StringBuilder fullAnalysis = new StringBuilder();
            addAnalysisSection(fullAnalysis, analysisNode, "overall", "Overall");
            addAnalysisSection(fullAnalysis, analysisNode, "pace", "Pace");
            addAnalysisSection(fullAnalysis, analysisNode, "heartRate", "Heart Rate");
            addAnalysisSection(fullAnalysis, analysisNode, "caloriesBurned", "Calories Burned");

            List<String> improvementList =
                    extractImprovements(contentJson.path("improvements"));

            List<String> suggestions = extractSuggestions(contentJson.path("suggestions"));
            List<String> safety = extractSafetyGuidelines(contentJson.path("safety"));

            return Recommendation.builder()
                    .activityId(activity.getId())
                    .userId(activity.getUserId())
                    .activityType(activity.getType())
                    .recommendation(fullAnalysis.toString().trim())
                    .improvement(improvementList)  // FIXED: Changed to 'improvement' (singular) to match Recommendation model
                    .suggestions(suggestions)
                    .safety(safety)
                    .createdAt(LocalDateTime.now())
                    .build();

        } catch (Exception e) {
            e.printStackTrace();
            return createDefaultRecommendation(activity);
        }
    }

    private Recommendation createDefaultRecommendation(Activity activity) {
        return Recommendation.builder()
                .activityId(activity.getId())
                .userId(activity.getUserId())
                .activityType(activity.getType())
                .recommendation("No analysis available")
                .improvement(Collections.singletonList("No improvements suggested"))  // FIXED: Changed to 'improvement'
                .suggestions(Collections.singletonList("No specific suggestion suggested"))
                .safety(Arrays.asList("Always warm up before exercise", "Stay hydrated", "Listen to your body"))
                .createdAt(LocalDateTime.now())
                .build();
    }

    private List<String> extractSafetyGuidelines(JsonNode safetyNode) {
        List<String> safety = new ArrayList<>();
        if (safetyNode.isArray()) {
            safetyNode.forEach(item -> safety.add(item.asText()));
        }
        return safety.isEmpty()
                ? Collections.singletonList("No safety guidelines suggested")
                : safety;
    }

    private List<String> extractSuggestions(JsonNode suggestionsNode) {
        List<String> suggestions = new ArrayList<>();
        if (suggestionsNode.isArray()) {
            suggestionsNode.forEach(suggestion -> {
                String workout = suggestion.path("workout").asText();
                String description = suggestion.path("description").asText();
                suggestions.add(String.format("%s: %s", workout, description));
            });
        }
        return suggestions.isEmpty()
                ? Collections.singletonList("No specific suggestion suggested")
                : suggestions;
    }

    // ================= HELPERS =================
    private List<String> extractImprovements(JsonNode improvementsNode) {
        if (!improvementsNode.isArray()) {
            return Collections.singletonList("No improvements suggested");
        }

        List<String> improvements = new ArrayList<>();

        improvementsNode.forEach(node -> {
            String area = node.path("area").asText("General");
            String recommendation =
                    node.path("recommendation").asText("No recommendation");

            improvements.add(area + ": " + recommendation);
        });

        return improvements.isEmpty()
                ? Collections.singletonList("No improvements suggested")
                : improvements;
    }

    private void addAnalysisSection(
            StringBuilder builder,
            JsonNode analysis,
            String key,
            String title
    ) {
        String text = analysis.path(key).asText();
        if (!text.isBlank()) {
            builder.append(title)
                    .append(": ")
                    .append(text)
                    .append("\n\n");
        }
    }

    // ================= PROMPT =================
    private String createPromptForActivity(Activity activity) {
        return String.format("""
            You are a fitness expert AI.
            Respond ONLY with STRICT VALID JSON.
            Do NOT include markdown, explanations, or backticks.

            {
              "analysis": {
                "overall": "Overall analysis here",
                "pace": "Pace analysis here",
                "heartRate": "Heart rate analysis here",
                "caloriesBurned": "Calories burned analysis here"
              },
              "improvements": [
                {
                  "area": "Area name",
                  "recommendation": "Detailed recommendation"
                }
              ],
              "suggestions": [
                {
                  "workout": "Workout name",
                  "description": "Detailed description"
                }
              ],
              "safety": [
                "Safety point 1",
                "Safety point 2"
              ]
            }

            Activity Details:
            Type: %s
            Duration (minutes): %d
            Calories Burned: %d
            Additional Metrics: %s
            """,
                activity.getType(),
                activity.getDuration(),
                activity.getCaloriesBurned(),
                activity.getAdditionalMetrics()
        );
    }
}