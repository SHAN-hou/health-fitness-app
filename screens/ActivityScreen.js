import React from 'react';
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

const ActivityItem = ({ type, duration, calories, time, icon }) => (
  <View style={styles.activityItem}>
    <View style={styles.activityIcon}>
      <Ionicons name={icon} size={24} color="#10b981" />
    </View>
    <View style={styles.activityInfo}>
      <Text style={styles.activityType}>{type}</Text>
      <Text style={styles.activityTime}>{time}</Text>
    </View>
    <View style={styles.activityStats}>
      <Text style={styles.activityDuration}>{duration}</Text>
      <Text style={styles.activityCalories}>{calories} 千卡</Text>
    </View>
  </View>
);

export default function ActivityScreen() {
  const weeklyData = [
    { day: '一', value: 6500 },
    { day: '二', value: 8200 },
    { day: '三', value: 7800 },
    { day: '四', value: 9100 },
    { day: '五', value: 8432 },
    { day: '六', value: 5200 },
    { day: '日', value: 4800 },
  ];

  const maxValue = Math.max(...weeklyData.map(d => d.value));

  const todayActivities = [
    { type: '晨跑', duration: '30分钟', calories: 280, time: '07:30', icon: 'walk' },
    { type: '健身房训练', duration: '45分钟', calories: 350, time: '18:00', icon: 'barbell' },
    { type: '散步', duration: '20分钟', calories: 85, time: '20:30', icon: 'footsteps' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 周统计图表 */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>本周运动统计</Text>
          <Ionicons name="trending-up" size={20} color="#10b981" />
        </View>
        <View style={styles.chartContainer}>
          {weeklyData.map((item, index) => (
            <View key={index} style={styles.chartBar}>
              <View style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar,
                    { height: `${(item.value / maxValue) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.barLabel}>{item.day}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 今日运动 */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>今日运动</Text>
      </View>
      
      {todayActivities.map((activity, index) => (
        <ActivityItem key={index} {...activity} />
      ))}

      {/* 添加运动按钮 */}
      <TouchableOpacity style={styles.addButton}>
        <Ionicons name="add" size={24} color="#ffffff" />
        <Text style={styles.addButtonText}>记录新运动</Text>
      </TouchableOpacity>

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
  chartCard: {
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
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 120,
    alignItems: 'flex-end',
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
  },
  barContainer: {
    width: 24,
    height: 100,
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    backgroundColor: '#10b981',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    minHeight: 8,
  },
  barLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 8,
  },
  sectionHeader: {
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activityIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ecfdf5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityInfo: {
    flex: 1,
    marginLeft: 12,
  },
  activityType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  activityTime: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  activityStats: {
    alignItems: 'flex-end',
  },
  activityDuration: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  activityCalories: {
    fontSize: 14,
    color: '#f97316',
    marginTop: 2,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
