import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { StatusBarBackground } from '../components/common/StatusBarBackground';
import { theme } from '../constants/theme';

export const SettingsScreen = () => {
  const handlePrivacySettings = () => {
    console.log('Privacy settings pressed');
  };

  const handleNotificationSettings = () => {
    console.log('Notification settings pressed');
  };

  const handleDataExport = () => {
    console.log('Data export pressed');
  };

  const handleAboutApp = () => {
    console.log('About app pressed');
  };

    return (
    <SafeAreaView style={styles.container}>
      <StatusBarBackground />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>
        
        {/* Account Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Card 
            title="Account Information"
            subtitle="Manage your account settings"
            variant="elevated"
          >
            <View style={styles.accountContent}>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Email</Text>
                <Text style={styles.settingValue}>user@example.com</Text>
              </View>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Subscription</Text>
                <Text style={styles.settingValue}>Free Plan</Text>
              </View>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Manage Account" 
                onPress={() => console.log('Manage account')}
                variant="outline"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Privacy & Security Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          <Card 
            title="Data Protection"
            subtitle="Control your privacy settings"
            variant="elevated"
          >
            <View style={styles.privacyContent}>
              <Text style={styles.privacyText}>
                Your health data is encrypted and stored locally on your device
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Privacy Settings" 
                onPress={handlePrivacySettings}
                variant="primary"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <Card 
            title="Alert Preferences"
            subtitle="Configure notification settings"
            variant="outlined"
          >
            <View style={styles.notificationContent}>
              <Text style={styles.notificationText}>
                Choose what notifications you want to receive
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Notification Settings" 
                onPress={handleNotificationSettings}
                variant="secondary"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <Card 
            title="Export & Backup"
            subtitle="Manage your health data"
            variant="elevated"
          >
            <View style={styles.dataContent}>
              <Text style={styles.dataText}>
                Export your health data or create backups
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Export Data" 
                onPress={handleDataExport}
                variant="outline"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Card 
            title="App Information"
            subtitle="Version and support details"
            variant="elevated"
          >
            <View style={styles.aboutContent}>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Version</Text>
                <Text style={styles.settingValue}>1.0.0</Text>
              </View>
              <View style={styles.settingRow}>
                <Text style={styles.settingLabel}>Build</Text>
                <Text style={styles.settingValue}>2024.1.1</Text>
              </View>
              <View style={styles.buttonSpacing} />
              <Button 
                title="About App" 
                onPress={handleAboutApp}
                variant="outline"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.teal,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginTop: -44, // Extend header upward to cover the gap
    paddingTop: 44 + theme.spacing.sm, // Reduced padding for thinner header
  },
  title: {
    ...theme.typography.title,
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 20,
  },
  subtitle: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  section: {
    padding: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  buttonSpacing: {
    height: theme.spacing.sm,
  },
  accountContent: {
    // Account content styling
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  settingLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  settingValue: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  privacyContent: {
    // Privacy content styling
  },
  privacyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  notificationContent: {
    // Notification content styling
  },
  notificationText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  dataContent: {
    // Data content styling
  },
  dataText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  aboutContent: {
    // About content styling
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});
