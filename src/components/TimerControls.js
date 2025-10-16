import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const TimerControls = ({ status, onStart, onPause, onReset, mode }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>🎮 CONTROLS</Text>
      
      <View style={styles.controlsGrid}>
        {/* Main Control Button */}
        <View style={styles.mainControlContainer}>
          {status === 'IDLE' || status === 'PAUSED' ? (
            <TouchableOpacity onPress={onStart} activeOpacity={0.8}>
              <LinearGradient
                colors={[COLORS.gradientStart, COLORS.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.mainButton}
              >
                <Text style={styles.mainButtonIcon}>
                  {status === 'IDLE' ? '▶' : '▶'}
                </Text>
                <Text style={styles.mainButtonText}>
                  {status === 'IDLE' ? 'START' : 'RESUME'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={onPause} activeOpacity={0.8}>
              <LinearGradient
                colors={[COLORS.warning, '#FFB74D']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.mainButton}
              >
                <Text style={styles.mainButtonIcon}>⏸</Text>
                <Text style={styles.mainButtonText}>PAUSE</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        {/* Secondary Controls */}
        <View style={styles.secondaryControls}>
          {status !== 'IDLE' && (
            <TouchableOpacity onPress={onReset} activeOpacity={0.7} style={styles.secondaryButton}>
              <View style={styles.resetButtonContent}>
                <Text style={styles.secondaryIcon}>↻</Text>
                <Text style={styles.secondaryText}>RESET</Text>
              </View>
            </TouchableOpacity>
          )}
          
          <View style={styles.statusIndicator}>
            <Text style={styles.statusText}>
              {status === 'RUNNING' ? '🟢 RUNNING' : 
               status === 'PAUSED' ? '🟡 PAUSED' : 
               '⚫ IDLE'}
            </Text>
          </View>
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
  controlsGrid: {
    flexDirection: 'column',
    gap: 15,
  },
  mainControlContainer: {
    alignItems: 'center',
  },
  mainButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 20,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  mainButtonIcon: {
    fontSize: 50,
    color: COLORS.text,
    marginBottom: 8,
  },
  mainButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 2,
  },
  secondaryControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 15,
  },
  secondaryButton: {
    flex: 1,
  },
  resetButtonContent: {
    backgroundColor: COLORS.cardBg,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.danger,
  },
  secondaryIcon: {
    fontSize: 24,
    color: COLORS.danger,
    marginBottom: 4,
  },
  secondaryText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.danger,
    letterSpacing: 1,
  },
  statusIndicator: {
    flex: 1,
    backgroundColor: COLORS.cardBg,
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBgLight,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
});

export default TimerControls;
