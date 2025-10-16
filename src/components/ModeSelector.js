import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const ModeSelector = ({ currentMode, onModeChange, disabled }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>⚙️ MODE SELECT</Text>
      <View style={styles.modeGrid}>
        <TouchableOpacity
          style={[styles.modeCard, disabled && styles.disabled]}
          onPress={() => onModeChange('WORK')}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <LinearGradient
            colors={currentMode === 'WORK' ? [COLORS.gradientStart, COLORS.gradientEnd] : ['#2D1B16', '#3D2B26']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modeCardGradient}
          >
            <View style={styles.modeContent}>
              <Text style={styles.modeIcon}>⚡</Text>
              <Text style={[styles.modeTitle, currentMode === 'WORK' && styles.activeModeTitle]}>
                WORK
              </Text>
              <Text style={styles.modeDuration}>25 min</Text>
              {currentMode === 'WORK' && (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>ACTIVE</Text>
                </View>
              )}
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.modeCard, disabled && styles.disabled]}
          onPress={() => onModeChange('BREAK')}
          disabled={disabled}
          activeOpacity={0.7}
        >
          <LinearGradient
            colors={currentMode === 'BREAK' ? [COLORS.breakLight, COLORS.break] : ['#2D1B16', '#3D2B26']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modeCardGradient}
          >
            <View style={styles.modeContent}>
              <Text style={styles.modeIcon}>🎯</Text>
              <Text style={[styles.modeTitle, currentMode === 'BREAK' && styles.activeModeTitle]}>
                BREAK
              </Text>
              <Text style={styles.modeDuration}>5 min</Text>
              {currentMode === 'BREAK' && (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>ACTIVE</Text>
                </View>
              )}
            </View>
          </LinearGradient>
        </TouchableOpacity>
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
  modeGrid: {
    flexDirection: 'row',
    gap: 15,
  },
  modeCard: {
    flex: 1,
    height: 120,
  },
  modeCardGradient: {
    flex: 1,
    borderRadius: 12,
    padding: 15,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  modeTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 1,
    marginBottom: 4,
  },
  activeModeTitle: {
    color: COLORS.text,
  },
  modeDuration: {
    fontSize: 12,
    color: COLORS.textSecondary,
    opacity: 0.7,
  },
  activeIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  activeText: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default ModeSelector;
