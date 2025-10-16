import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const TimerDisplay = ({ seconds, mode }) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const displayMinutes = String(minutes).padStart(2, '0');
  const displaySeconds = String(remainingSeconds).padStart(2, '0');

  const gradientColors = mode === 'WORK' 
    ? [COLORS.gradientStart, COLORS.gradientEnd] 
    : [COLORS.breakLight, COLORS.break];

  const progressPercent = mode === 'WORK' 
    ? ((1500 - seconds) / 1500) * 100 
    : ((300 - seconds) / 300) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.timerWrapper}>
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.timerCard}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.modeIcon}>
              {mode === 'WORK' ? '⚡' : '🎯'}
            </Text>
            <Text style={styles.modeLabel}>
              {mode === 'WORK' ? 'WORK TIME' : 'BREAK TIME'}
            </Text>
          </View>
          
          <View style={styles.timeContainer}>
            <Text style={styles.timerText}>
              {displayMinutes}
            </Text>
            <Text style={styles.separator}>:</Text>
            <Text style={styles.timerText}>
              {displaySeconds}
            </Text>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={['#FFFFFF', '#FFFF00']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressFill, { width: `${progressPercent}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{Math.round(progressPercent)}%</Text>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 25,
    paddingHorizontal: 15,
  },
  timerWrapper: {
    width: '100%',
  },
  timerCard: {
    width: '100%',
    borderRadius: 15,
    padding: 30,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  modeIcon: {
    fontSize: 40,
    marginBottom: 5,
  },
  modeLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 2,
    opacity: 0.9,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },
  timerText: {
    fontSize: 80,
    fontWeight: '900',
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  separator: {
    fontSize: 80,
    fontWeight: '900',
    color: COLORS.text,
    marginHorizontal: 5,
    opacity: 0.8,
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressTrack: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    opacity: 0.8,
  },
});

export default TimerDisplay;
