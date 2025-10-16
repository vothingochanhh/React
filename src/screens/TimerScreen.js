import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Text,
} from 'react-native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../constants/colors';
import { TIMER_MODES, DEFAULT_TIMES, TIMER_STATUS } from '../constants/timer';
import TimerDisplay from '../components/TimerDisplay';
import TimerControls from '../components/TimerControls';
import ModeSelector from '../components/ModeSelector';
import SessionCounter from '../components/SessionCounter';
import { saveSession, getSessions } from '../utils/storage';
import {
  registerForPushNotificationsAsync,
  sendLocalNotification,
} from '../utils/notifications';

export default function TimerScreen({ navigation }) {
  const [mode, setMode] = useState(TIMER_MODES.WORK);
  const [status, setStatus] = useState(TIMER_STATUS.IDLE);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIMES.WORK);
  const [workSessions, setWorkSessions] = useState(0);
  const [breakSessions, setBreakSessions] = useState(0);

  const intervalRef = useRef(null);

  // Đăng ký notification khi mount
  useEffect(() => {
    registerForPushNotificationsAsync();
    loadTodaySessions();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      deactivateKeepAwake();
    };
  }, []);

  // Load số phiên hôm nay
  const loadTodaySessions = async () => {
    const sessions = await getSessions();
    const today = new Date().toDateString();
    const todaySessions = sessions.filter(
      (s) => new Date(s.date).toDateString() === today
    );

    setWorkSessions(todaySessions.filter((s) => s.type === 'WORK').length);
    setBreakSessions(todaySessions.filter((s) => s.type === 'BREAK').length);
  };

  // Xử lý timer
  useEffect(() => {
    if (status === TIMER_STATUS.RUNNING) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [status]);

  // Khi timer hoàn thành
  const handleTimerComplete = async () => {
    setStatus(TIMER_STATUS.IDLE);
    deactivateKeepAwake();

    // Rung và thông báo
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    if (mode === TIMER_MODES.WORK) {
      await sendLocalNotification(
        '🎉 Hoàn thành phiên làm việc!',
        'Bạn đã hoàn thành 25 phút làm việc. Hãy nghỉ ngơi!'
      );
      setWorkSessions((prev) => prev + 1);
    } else {
      await sendLocalNotification(
        '✅ Hết giờ nghỉ!',
        'Đã nghỉ đủ rồi, tiếp tục làm việc thôi!'
      );
      setBreakSessions((prev) => prev + 1);
    }

    // Lưu session
    await saveSession({
      type: mode,
      duration: mode === TIMER_MODES.WORK ? DEFAULT_TIMES.WORK : DEFAULT_TIMES.BREAK,
      date: new Date().toISOString(),
      completed: true,
    });

    // Tự động chuyển mode
    const nextMode = mode === TIMER_MODES.WORK ? TIMER_MODES.BREAK : TIMER_MODES.WORK;
    setMode(nextMode);
    setTimeLeft(
      nextMode === TIMER_MODES.WORK ? DEFAULT_TIMES.WORK : DEFAULT_TIMES.BREAK
    );
  };

  const handleStart = async () => {
    setStatus(TIMER_STATUS.RUNNING);
    await activateKeepAwakeAsync();
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePause = async () => {
    setStatus(TIMER_STATUS.PAUSED);
    deactivateKeepAwake();
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleReset = async () => {
    setStatus(TIMER_STATUS.IDLE);
    setTimeLeft(mode === TIMER_MODES.WORK ? DEFAULT_TIMES.WORK : DEFAULT_TIMES.BREAK);
    deactivateKeepAwake();
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  const handleModeChange = async (newMode) => {
    if (status !== TIMER_STATUS.IDLE) return;

    setMode(newMode);
    setTimeLeft(
      newMode === TIMER_MODES.WORK ? DEFAULT_TIMES.WORK : DEFAULT_TIMES.BREAK
    );
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>⚡ FOCUS ZONE</Text>
            <Text style={styles.subtitle}>PRODUCTIVITY DASHBOARD</Text>
          </View>
          <TouchableOpacity
            style={styles.historyButton}
            onPress={() => navigation.navigate('History')}
            activeOpacity={0.7}
          >
            <Text style={styles.historyButtonIcon}>📈</Text>
            <Text style={styles.historyButtonText}>STATS</Text>
          </TouchableOpacity>
        </View>

        {/* Top Section - Mode & Timer */}
        <View style={styles.topSection}>
          <ModeSelector
            currentMode={mode}
            onModeChange={handleModeChange}
            disabled={status !== TIMER_STATUS.IDLE}
          />
          <TimerDisplay seconds={timeLeft} mode={mode} />
        </View>

        {/* Middle Section - Controls */}
        <View style={styles.middleSection}>
          <TimerControls
            status={status}
            onStart={handleStart}
            onPause={handlePause}
            onReset={handleReset}
            mode={mode}
          />
        </View>

        {/* Bottom Section - Stats */}
        <View style={styles.bottomSection}>
          <SessionCounter
            workSessions={workSessions}
            breakSessions={breakSessions}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 60,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  headerLeft: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: '600',
    letterSpacing: 2,
  },
  historyButton: {
    backgroundColor: COLORS.cardBg,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBgLight,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  historyButtonIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  historyButtonText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textSecondary,
    letterSpacing: 1,
  },
  topSection: {
    marginBottom: 20,
  },
  middleSection: {
    marginBottom: 20,
  },
  bottomSection: {
    marginBottom: 20,
  },
});
