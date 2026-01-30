import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const HealthCard = ({ icon, title, value, unit, color, bgColor, progress }) => (
  <View style={[styles.healthCard, { backgroundColor: bgColor }]}>
    <View style={styles.cardHeader}>
      <View style={[styles.iconContainer, { backgroundColor: 'rgba(255,255,255,0.8)' }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      {progress !== undefined && (
        <Text style={styles.progressText}>{progress}%</Text>
      )}
    </View>
    <Text style={styles.cardTitle}>{title}</Text>
    <View style={styles.valueContainer}>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardUnit}>{unit}</Text>
    </View>
    {progress !== undefined && (
      <View style={styles.progressBarBg}>
        <View 
          style={[
            styles.progressBar, 
            { width: `${Math.min(progress, 100)}%`, backgroundColor: color }
          ]} 
        />
      </View>
    )}
  </View>
);

export default function HomeScreen() {
  const [waterCount, setWaterCount] = useState(6);
  const waterGoal = 8;

  const healthData = {
    steps: 8432,
    stepsGoal: 10000,
    heartRate: 72,
    calories: 1850,
    caloriesGoal: 2200,
    sleep: 7.5,
  };

  const today = new Date();
  const dateString = today.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 欢迎横幅 */}
      <View style={styles.banner}>
        <Text style={styles.bannerSubtitle}>今日目标进度</Text>
        <Text style={styles.bannerTitle}>继续加油! 💪</Text>
        <View style={styles.bannerProgressContainer}>
          <View style={styles.bannerProgressBg}>
            <View 
              style={[
                styles.bannerProgress, 
                { width: `${(healthData.steps / healthData.stepsGoal) * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.bannerProgressText}>
            {Math.round((healthData.steps / healthData.stepsGoal) * 100)}%
          </Text>
        </View>
      </View>

      {/* 健康数据卡片 */}
      <View style={styles.cardsContainer}>
        <HealthCard
          icon="footsteps"
          title="今日步数"
          value={healthData.steps.toLocaleString()}
          unit="步"
          color="#10b981"
          bgColor="#ecfdf5"
          progress={Math.round((healthData.steps / healthData.stepsGoal) * 100)}
        />
        <HealthCard
          icon="heart"
          title="心率"
          value={healthData.heartRate}
          unit="bpm"
          color="#ef4444"
          bgColor="#fef2f2"
        />
        <HealthCard
          icon="flame"
          title="消耗热量"
          value={healthData.calories}
          unit="千卡"
          color="#f97316"
          bgColor="#fff7ed"
          progress={Math.round((healthData.calories / healthData.caloriesGoal) * 100)}
        />
        <HealthCard
          icon="moon"
          title="睡眠时长"
          value={healthData.sleep}
          unit="小时"
          color="#6366f1"
          bgColor="#eef2ff"
        />
      </View>

      {/* 饮水提醒 */}
      <View style={styles.waterCard}>
        <View style={styles.waterHeader}>
          <View style={styles.waterInfo}>
            <View style={styles.waterIconContainer}>
              <Ionicons name="water" size={24} color="#ffffff" />
            </View>
            <View>
              <Text style={styles.waterTitle}>饮水量</Text>
              <Text style={styles.waterSubtitle}>{waterCount} / {waterGoal} 杯</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.waterButton}
            onPress={() => setWaterCount(prev => Math.min(prev + 1, waterGoal))}
          >
            <Text style={styles.waterButtonText}>+1 杯</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.waterProgressContainer}>
          {Array.from({ length: waterGoal }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.waterDot,
                { backgroundColor: i < waterCount ? '#3b82f6' : '#bfdbfe' }
              ]}
            />
          ))}
        </View>
      </View>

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
  banner: {
    backgroundColor: '#10b981',
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  bannerTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  bannerProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  bannerProgressBg: {
    flex: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  bannerProgress: {
    height: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 6,
  },
  bannerProgressText: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginLeft: 12,
    fontSize: 16,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  healthCard: {
    width: (width - 48) / 2,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  cardTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  cardUnit: {
    fontSize: 14,
    color: '#6b7280',
    marginLeft: 4,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 4,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  waterCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 16,
    padding: 16,
    marginTop: 4,
  },
  waterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waterInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  waterIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  waterTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  waterSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  waterButton: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  waterButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  waterProgressContainer: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  waterDot: {
    flex: 1,
    height: 12,
    borderRadius: 6,
  },
});
