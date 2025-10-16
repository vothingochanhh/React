import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const SessionCounter = ({ workSessions, breakSessions }) => {
  const totalSessions = workSessions + breakSessions;
  const workPercentage = totalSessions > 0 ? (workSessions / totalSessions) * 100 : 0;
  
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>📊 TODAY'S STATS</Text>
      
      <View style={styles.statsGrid}>
        {/* Total Sessions Card */}
        <View style={styles.totalCard}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.totalCardGradient}
          >
            <Text style={styles.totalNumber}>{totalSessions}</Text>
            <Text style={styles.totalLabel}>TOTAL SESSIONS</Text>
            <View style={styles.progressRing}>
              <Text style={styles.progressText}>{Math.round(workPercentage)}%</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Individual Stats */}
        <View style={styles.individualStats}>
          <View style={styles.statItem}>
            <LinearGradient
              colors={['rgba(255, 107, 53, 0.2)', 'rgba(255, 138, 101, 0.2)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.statBox}
            >
              <Text style={styles.statIcon}>⚡</Text>
              <Text style={styles.statNumber}>{workSessions}</Text>
              <Text style={styles.statLabel}>WORK</Text>
            </LinearGradient>
          </View>

          <View style={styles.statItem}>
            <LinearGradient
              colors={['rgba(255, 23, 68, 0.2)', 'rgba(255, 89, 131, 0.2)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.statBox}
            >
              <Text style={styles.statIcon}>🎯</Text>
              <Text style={styles.statNumber}>{breakSessions}</Text>
              <Text style={styles.statLabel}>BREAK</Text>
            </LinearGradient>
          </View>
        </View>
      </View>

      {/* Achievement Badges */}
      <View style={styles.achievementSection}>
        <Text style={styles.achievementTitle}>🏆 ACHIEVEMENTS</Text>
        <View style={styles.badges}>
          {workSessions >= 5 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>🔥 FOCUSED</Text>
            </View>
          )}
          {totalSessions >= 10 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>💪 PRODUCTIVE</Text>
            </View>
          )}
          {workSessions >= 8 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>⭐ CHAMPION</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginBottom: 15,
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 20,
  },
  totalCard: {
    flex: 2,
  },
  totalCardGradient: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  totalNumber: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 5,
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 1,
    marginBottom: 10,
  },
  progressRing: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  individualStats: {
    flex: 1,
    gap: 10,
  },
  statItem: {
    flex: 1,
  },
  statBox: {
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  achievementSection: {
    marginTop: 10,
  },
  achievementTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
    marginBottom: 10,
    letterSpacing: 1,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: COLORS.cardBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 0.5,
  },
});

export default SessionCounter;
