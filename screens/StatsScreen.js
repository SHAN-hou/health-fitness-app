import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const StatCard = ({ value, label, color }) => (
  <View style={styles.statCard}>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const AchievementBadge = ({ title, description, unlocked }) => (
  <View style={[
    styles.achievementCard,
    { borderColor: unlocked ? '#fbbf24' : '#e5e7eb', backgroundColor: unlocked ? '#fffbeb' : '#f9fafb' }
  ]}>
    <View style={[
      styles.achievementIcon,
      { backgroundColor: unlocked ? '#fbbf24' : '#d1d5db' }
    ]}>
      <Ionicons name="trophy" size={20} color={unlocked ? '#ffffff' : '#6b7280'} />
    </View>
    <View style={styles.achievementInfo}>
      <Text style={[
        styles.achievementTitle,
        { color: unlocked ? '#1f2937' : '#9ca3af' }
      ]}>{title}</Text>
      <Text style={[
        styles.achievementDesc,
        { color: unlocked ? '#6b7280' : '#9ca3af' }
      ]}>{description}</Text>
    </View>
  </View>
);

export default function StatsScreen() {
  const stats = [
    { value: '156', label: '本月运动次数', color: '#10b981' },
    { value: '42.5k', label: '消耗总热量', color: '#f97316' },
    { value: '89.2', label: '公里总里程', color: '#3b82f6' },
    { value: '7.2h', label: '平均睡眠', color: '#6366f1' },
  ];

  const achievements = [
    { title: '运动达人', description: '连续7天完成运动目标', unlocked: true },
    { title: '早起鸟儿', description: '早晨6点前开始运动', unlocked: true },
    { title: '马拉松新手', description: '累计跑步42.195公里', unlocked: false },
    { title: '铁人三项', description: '一天内完成游泳、骑行、跑步', unlocked: false },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 健康概览 */}
      <View style={styles.overviewCard}>
        <Text style={styles.sectionTitle}>健康概览</Text>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </View>
      </View>

      {/* 成就徽章 */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>成就徽章</Text>
        <Text style={styles.sectionSubtitle}>2/4 已解锁</Text>
      </View>

      {achievements.map((achievement, index) => (
        <AchievementBadge key={index} {...achievement} />
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    paddingHorizontal: 16,
  },
  overviewCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 64) / 2,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    padding: 16,
    marginBottom: 12,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementInfo: {
    marginLeft: 12,
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  achievementDesc: {
    fontSize: 12,
    marginTop: 2,
  },
});
