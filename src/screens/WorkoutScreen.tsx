import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  completed: boolean;
}

export default function WorkoutScreen() {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: '1', name: 'Press de Banca', sets: 4, reps: '8-12', completed: false },
    { id: '2', name: 'Sentadillas', sets: 3, reps: '10-15', completed: false },
    { id: '3', name: 'Dominadas', sets: 3, reps: '6-10', completed: false },
    { id: '4', name: 'Press Militar', sets: 4, reps: '8-12', completed: false },
    { id: '5', name: 'Remo con Barra', sets: 3, reps: '8-12', completed: false },
  ]);

  const toggleExercise = (id: string) => {
    setExercises(exercises.map(exercise =>
      exercise.id === id
        ? { ...exercise, completed: !exercise.completed }
        : exercise
    ));
  };

  const completedCount = exercises.filter(ex => ex.completed).length;
  const totalExercises = exercises.length;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#00D9FF', '#0099CC']}
        style={styles.header}
      >
        <Text style={styles.title}>Entrenamiento</Text>
        <Text style={styles.progress}>
          {completedCount} de {totalExercises} ejercicios completados
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.workoutCard}>
          <Text style={styles.workoutTitle}>Rutina de Fuerza - Día 1</Text>
          <Text style={styles.workoutTime}>⏱️ 45 minutos</Text>
        </View>

        <View style={styles.exercisesList}>
          {exercises.map((exercise, index) => (
            <TouchableOpacity
              key={exercise.id}
              style={[
                styles.exerciseCard,
                exercise.completed && styles.exerciseCompleted
              ]}
              onPress={() => toggleExercise(exercise.id)}
            >
              <View style={styles.exerciseHeader}>
                <Text style={[
                  styles.exerciseNumber,
                  exercise.completed && styles.exerciseNumberCompleted
                ]}>
                  {index + 1}
                </Text>
                <Text style={[
                  styles.exerciseName,
                  exercise.completed && styles.exerciseNameCompleted
                ]}>
                  {exercise.name}
                </Text>
                {exercise.completed && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
              <Text style={[
                styles.exerciseDetails,
                exercise.completed && styles.exerciseDetailsCompleted
              ]}>
                {exercise.sets} series × {exercise.reps} repeticiones
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.finishButton}>
          <Text style={styles.finishButtonText}>
            Finalizar Entrenamiento
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  progress: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  workoutCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  workoutTime: {
    fontSize: 14,
    color: '#666',
  },
  exercisesList: {
    marginBottom: 30,
  },
  exerciseCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  exerciseCompleted: {
    backgroundColor: '#e8f5e8',
    borderColor: '#00D9FF',
    borderWidth: 2,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  exerciseNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    lineHeight: 30,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginRight: 15,
  },
  exerciseNumberCompleted: {
    backgroundColor: '#00D9FF',
    color: 'white',
  },
  exerciseName: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  exerciseNameCompleted: {
    color: '#00D9FF',
    textDecorationLine: 'line-through',
  },
  exerciseDetails: {
    fontSize: 14,
    color: '#666',
    marginLeft: 45,
  },
  exerciseDetailsCompleted: {
    color: '#666',
    textDecorationLine: 'line-through',
  },
  checkmark: {
    fontSize: 18,
    color: '#00D9FF',
    fontWeight: 'bold',
  },
  finishButton: {
    backgroundColor: '#00D9FF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  finishButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});