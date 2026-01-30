import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={20} color="#6b7280" />
    <Text style={styles.menuLabel}>{label}</Text>
    <Ionicons name="chevron-forward" size={20} color="#d1d5db" />
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const userStats = [
    { value: '12', label: '成就' },
    { value: '89.2', label: '公里' },
    { value: '30', label: '天数' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 用户信息卡片 */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={48} color="#ffffff" />
        </View>
        <Text style={styles.userName}>健康用户</Text>
        <Text style={styles.userSubtitle}>坚持运动第 30 天</Text>
        
        <View style={styles.userStats}>
          {userStats.map((stat, index) => (
            <View key={index} style={styles.userStatItem}>
              <Text style={[
                styles.userStatValue,
                { color: index === 0 ? '#10b981' : index === 1 ? '#f97316' : '#3b82f6' }
              ]}>{stat.value}</Text>
              <Text style={styles.userStatLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 菜单列表 */}
      <View style={styles.menuCard}>
        <MenuItem icon="calendar-outline" label="运动历史" />
        <View style={styles.menuDivider} />
        <MenuItem icon="trophy-outline" label="我的成就" />
        <View style={styles.menuDivider} />
        <MenuItem icon="notifications-outline" label="提醒设置" />
        <View style={styles.menuDivider} />
        <MenuItem icon="settings-outline" label="设置" />
      </View>

      {/* 关于 */}
      <View style={styles.menuCard}>
        <MenuItem icon="information-circle-outline" label="关于我们" />
        <View style={styles.menuDivider} />
        <MenuItem icon="help-circle-outline" label="帮助与反馈" />
      </View>

      <Text style={styles.versionText}>版本 1.0.0</Text>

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
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 16,
  },
  userSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  userStats: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    width: '100%',
    justifyContent: 'space-around',
  },
  userStatItem: {
    alignItems: 'center',
  },
  userStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  userStatLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  menuCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
    marginLeft: 12,
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginLeft: 48,
  },
  versionText: {
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 24,
  },
});
