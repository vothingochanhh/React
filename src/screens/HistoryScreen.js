import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { getSessions, getStatistics, clearAllData } from '../utils/storage';

export default function HistoryScreen({ navigation }) {
  const [sessions, setSessions] = useState([]);
  const [stats, setStats] = useState({});
  const [viewMode, setViewMode] = useState('today'); // 'today' or 'week'

  useEffect(() => {
    loadData();
  }, [viewMode]);

  const loadData = async () => {
    const allSessions = await getSessions();
    const statistics = await getStatistics(7);

    if (viewMode === 'today') {
      const today = new Date().toDateString();
      const todaySessions = allSessions.filter(
        (s) => new Date(s.date).toDateString() === today
      );
      setSessions(todaySessions);
    } else {
      setSessions(allSessions.slice(-50)); // Lấy 50 phiên gần nhất
    }

    setStats(statistics);
  };

  const handleClearAll = () => {
    Alert.alert(
      'Xóa tất cả dữ liệu?',
      'Bạn có chắc muốn xóa toàn bộ lịch sử? Hành động này không thể hoàn tác.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            loadData();
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} phút`;
  };

  // Tính tổng số phiên
  const getTotalStats = () => {
    const workCount = sessions.filter((s) => s.type === 'WORK').length;
    const breakCount = sessions.filter((s) => s.type === 'BREAK').length;
    const totalMinutes = sessions.reduce((sum, s) => sum + s.duration / 60, 0);

    return { workCount, breakCount, totalMinutes: Math.round(totalMinutes) };
  };

  const { workCount, breakCount, totalMinutes } = getTotalStats();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButtonContainer}
        >
          <Text style={styles.backButton}>← Quay lại</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.title}>📊 Lịch sử</Text>
          <Text style={styles.subtitle}>Theo dõi tiến độ</Text>
        </View>
        <TouchableOpacity onPress={handleClearAll} style={styles.clearButtonContainer}>
          <Text style={styles.clearButton}>🗑️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.toggleContainer}>
        <View style={styles.toggleWrapper}>
          <TouchableOpacity
            style={[styles.toggleButton]}
            onPress={() => setViewMode('today')}
            activeOpacity={0.8}
          >
            {viewMode === 'today' ? (
              <LinearGradient
                colors={[COLORS.work, COLORS.workLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.toggleButtonActive}
              >
                <Text style={styles.toggleTextActive}>Hôm nay</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.toggleText}>Hôm nay</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton]}
            onPress={() => setViewMode('week')}
            activeOpacity={0.8}
          >
            {viewMode === 'week' ? (
              <LinearGradient
                colors={[COLORS.work, COLORS.workLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.toggleButtonActive}
              >
                <Text style={styles.toggleTextActive}>Tuần này</Text>
              </LinearGradient>
            ) : (
              <Text style={styles.toggleText}>Tuần này</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <LinearGradient
          colors={['rgba(102, 126, 234, 0.15)', 'rgba(129, 140, 248, 0.15)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statBox}
        >
          <Text style={styles.statNumber}>{workCount}</Text>
          <Text style={styles.statLabel}>🔥 Làm việc</Text>
        </LinearGradient>
        <LinearGradient
          colors={['rgba(236, 72, 153, 0.15)', 'rgba(244, 114, 182, 0.15)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statBox}
        >
          <Text style={styles.statNumber}>{breakCount}</Text>
          <Text style={styles.statLabel}>☕ Nghỉ ngơi</Text>
        </LinearGradient>
        <LinearGradient
          colors={['rgba(6, 182, 212, 0.15)', 'rgba(8, 145, 178, 0.15)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statBox}
        >
          <Text style={styles.statNumber}>{totalMinutes}</Text>
          <Text style={styles.statLabel}>⏱️ Phút</Text>
        </LinearGradient>
      </View>

      <ScrollView style={styles.sessionList} showsVerticalScrollIndicator={false}>
        {sessions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Chưa có phiên làm việc nào! 🚀
            </Text>
          </View>
        ) : (
          sessions
            .slice()
            .reverse()
            .map((session, index) => (
              <View
                key={index}
                style={[
                  styles.sessionItem,
                  {
                    borderLeftColor:
                      session.type === 'WORK' ? COLORS.workLight : COLORS.breakLight,
                  },
                ]}
              >
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionType}>
                    {session.type === 'WORK' ? '🔥 Làm việc' : '☕ Nghỉ ngơi'}
                  </Text>
                  <Text style={styles.sessionDuration}>
                    {formatDuration(session.duration)}
                  </Text>
                </View>
                <Text style={styles.sessionDate}>{formatDate(session.date)}</Text>
              </View>
            ))
        )}
      </ScrollView>

      {/* Biểu đồ đơn giản 7 ngày */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>📈 Thống kê 7 ngày</Text>
        <View style={styles.chartBars}>
          {Object.entries(stats)
            .slice(0, 7)
            .reverse()
            .map(([date, data]) => {
              const total = data.work + data.break;
              const maxHeight = 100;
              const barHeight = total > 0 ? (total / 10) * maxHeight : 5;

              return (
                <View key={date} style={styles.barContainer}>
                  <LinearGradient
                    colors={total > 0 ? [COLORS.work, COLORS.workLight] : [COLORS.cardBgLight, COLORS.cardBgLight]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={[
                      styles.bar,
                      {
                        height: Math.min(barHeight, maxHeight),
                      },
                    ]}
                  >
                    {total > 0 && (
                      <Text style={styles.barText}>{total}</Text>
                    )}
                  </LinearGradient>
                  <Text style={styles.barLabel}>
                    {new Date(date).getDate()}
                  </Text>
                </View>
              );
            })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginBottom: 25,
  },
  backButtonContainer: {
    width: 80,
  },
  backButton: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '600',
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  clearButtonContainer: {
    width: 80,
    alignItems: 'flex-end',
  },
  clearButton: {
    fontSize: 24,
  },
  toggleContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  toggleWrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 25,
    padding: 6,
    gap: 8,
  },
  toggleButton: {
    flex: 1,
  },
  toggleButtonActive: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  toggleText: {
    paddingVertical: 12,
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: 14,
  },
  toggleTextActive: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingHorizontal: 20,
    gap: 10,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
    padding: 15,
    borderRadius: 15,
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.cardBgLight,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  sessionList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  sessionItem: {
    backgroundColor: COLORS.cardBg,
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderWidth: 1,
    borderColor: COLORS.cardBgLight,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sessionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  sessionType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  sessionDuration: {
    fontSize: 16,
    color: COLORS.accent,
    fontWeight: 'bold',
  },
  sessionDate: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  chartContainer: {
    backgroundColor: COLORS.cardBg,
    margin: 20,
    padding: 20,
    borderRadius: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: COLORS.cardBgLight,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  chartBars: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 120,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 5,
  },
  barText: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: 'bold',
  },
  barLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 8,
    fontWeight: '500',
  },
});
