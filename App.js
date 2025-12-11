import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";

// Simple 4-question test
const QUESTIONS = [
  {
    id: "q1",
    text: "In the last month, when did you drink alcohol most often?",
    dimension: "stress",
    options: [
      { label: "After work/school when stressed", value: 3 },
      { label: "When socializing", value: 1 },
      { label: "Out of boredom", value: 2 },
      { label: "Very rarely", value: 0 },
    ],
  },
  {
    id: "q2",
    text: "Emotionally, how do you usually feel right before you drink?",
    dimension: "lonely",
    options: [
      { label: "Lonely", value: 3 },
      { label: "Empty / numb", value: 2 },
      { label: "Mostly okay", value: 0 },
      { label: "Angry / tense", value: 2 },
    ],
  },
  {
    id: "q3",
    text: "On days you don’t drink, how do you feel?",
    dimension: "stress",
    options: [
      { label: "Like something is missing", value: 2 },
      { label: "Calmer", value: 0 },
      { label: "More restless", value: 3 },
      { label: "No real difference", value: 1 },
    ],
  },
  {
    id: "q4",
    text: "The day after you drink, what do you think about the most?",
    dimension: "lonely",
    options: [
      { label: "I feel ashamed of myself", value: 3 },
      { label: "I wish I hadn’t drunk that much", value: 2 },
      { label: "I don’t really think about it", value: 0 },
      { label: "This can’t keep going like this", value: 3 },
    ],
  },
];

export default function App() {
  // which screen: "welcome" or "quiz"
  const [screen, setScreen] = useState("welcome");

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSelectOption = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const allQuestionsAnswered = QUESTIONS.every(
    (q) => answers[q.id] !== undefined
  );

  const calculateResult = () => {
    let stressScore = 0;
    let lonelyScore = 0;

    QUESTIONS.forEach((q) => {
      const value = answers[q.id] ?? 0;

      if (q.dimension === "stress") {
        stressScore += value;
      }
      if (q.dimension === "lonely") {
        lonelyScore += value;
      }
    });

    let profile = "";
    let description = "";

    if (stressScore === 0 && lonelyScore === 0) {
      profile = "Low Risk";
      description =
        "Based on these 4 questions, your current relationship with alcohol doesn’t show strong red flags. Staying aware and intentional is still important.";
    } else if (stressScore > lonelyScore) {
      profile = "Stress-Driven Drinker";
      description =
        "Your answers suggest that alcohol shows up most when you feel stressed or overwhelmed. It’s working like a quick relief button for your nervous system.";
    } else if (lonelyScore > stressScore) {
      profile = "Emotion/Loneliness-Driven Drinker";
      description =
        "Your answers show that emotional discomfort and loneliness are the main triggers behind your drinking.";
    } else {
      profile = "Mixed Type";
      description =
        "There are strong signals from both stress and emotional loneliness. That makes understanding your patterns even more important, because alcohol is solving more than one problem at once.";
    }

    setResult({
      stressScore,
      lonelyScore,
      profile,
      description,
    });
  };

  // --- WELCOME SCREEN ---
  if (screen === "welcome") {
    return (
      <SafeAreaView style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>Welcome!</Text>

        <Text style={styles.welcomeSubtitle}>
          Let's start by finding out what is the actual cause of your addiction.
        </Text>

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => setScreen("quiz")}
        >
          <Text style={styles.startButtonText}>Start Quiz</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // --- QUIZ + RESULT SCREEN ---
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>4-Question Alcohol Profile Test</Text>

      {!result && (
        <>
          <FlatList
            data={QUESTIONS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => {
              const selectedValue = answers[item.id];
              return (
                <View style={styles.questionCard}>
                  <Text style={styles.questionText}>{item.text}</Text>
                  {item.options.map((opt) => {
                    const isSelected = selectedValue === opt.value;
                    return (
                      <TouchableOpacity
                        key={opt.label}
                        style={[
                          styles.optionButton,
                          isSelected && styles.optionButtonSelected,
                        ]}
                        onPress={() =>
                          handleSelectOption(item.id, opt.value)
                        }
                      >
                        <Text
                          style={[
                            styles.optionText,
                            isSelected && styles.optionTextSelected,
                          ]}
                        >
                          {opt.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              );
            }}
          />

          <TouchableOpacity
            style={[
              styles.submitButton,
              !allQuestionsAnswered && styles.submitButtonDisabled,
            ]}
            disabled={!allQuestionsAnswered}
            onPress={calculateResult}
          >
            <Text style={styles.submitButtonText}>
              {allQuestionsAnswered ? "Show My Analysis" : "Answer All Questions"}
            </Text>
          </TouchableOpacity>
        </>
      )}

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Your Profile</Text>
          <Text style={styles.resultProfile}>{result.profile}</Text>

          <Text style={styles.resultDescription}>{result.description}</Text>

          <Text style={styles.resultScores}>
            Stress Score: {result.stressScore}
            {"\n"}
            Loneliness Score: {result.lonelyScore}
          </Text>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setAnswers({});
              setResult(null);
              setScreen("welcome");
            }}
          >
            <Text style={styles.resetButtonText}>Restart</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Welcome Screen
  welcomeContainer: {
    flex: 1,
    backgroundColor: "#050814",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 16,
  },
  welcomeSubtitle: {
    fontSize: 18,
    color: "#d1d5db",
    textAlign: "center",
    marginBottom: 40,
  },
  startButton: {
    backgroundColor: "#3b82f6",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 999,
  },
  startButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },

  // Quiz / Result Screen
  container: {
    flex: 1,
    backgroundColor: "#050814",
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    marginVertical: 16,
  },
  questionCard: {
    backgroundColor: "#13182b",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  questionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#3b425d",
    marginTop: 6,
  },
  optionButtonSelected: {
    backgroundColor: "#3b82f6",
    borderColor: "#3b82f6",
  },
  optionText: {
    color: "#e5e7eb",
  },
  optionTextSelected: {
    color: "#ffffff",
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: "#22c55e",
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: "center",
    marginBottom: 16,
  },
  submitButtonDisabled: {
    backgroundColor: "#16a34a55",
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  resultCard: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  resultTitle: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 4,
  },
  resultProfile: {
    color: "#f97316",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 8,
  },
  resultDescription: {
    color: "#e5e7eb",
    fontSize: 15,
    marginBottom: 12,
  },
  resultScores: {
    color: "#9ca3af",
    fontSize: 13,
    marginBottom: 16,
  },
  resetButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#4b5563",
    paddingVertical: 10,
    alignItems: "center",
  },
  resetButtonText: {
    color: "#e5e7eb",
    fontWeight: "600",
  },
});
