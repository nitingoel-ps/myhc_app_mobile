import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { StatusBarBackground } from '../components/common/StatusBarBackground';
import { theme } from '../constants/theme';

export const ProfileScreen = () => {
  const handleEditProfile = () => {
    console.log('Edit profile pressed');
  };

  const handleViewMedicalHistory = () => {
    console.log('View medical history pressed');
  };

  const handleManageConnections = () => {
    console.log('Manage connections pressed');
  };

    return (
    <SafeAreaView style={styles.container}>
      <StatusBarBackground />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
        </View>
        
        {/* Personal Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <Card 
            title="Basic Details"
            subtitle="Your personal health information"
            variant="elevated"
          >
            <View style={styles.infoContent}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Name:</Text>
                <Text style={styles.infoValue}>Not set</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Date of Birth:</Text>
                <Text style={styles.infoValue}>Not set</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Gender:</Text>
                <Text style={styles.infoValue}>Not set</Text>
              </View>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Edit Profile" 
                onPress={handleEditProfile}
                variant="outline"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Medical Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medical Information</Text>
          <Card 
            title="Health Records"
            subtitle="Your medical history and conditions"
            variant="elevated"
          >
            <View style={styles.medicalContent}>
              <Text style={styles.medicalText}>
                No medical information available yet
              </Text>
              <Text style={styles.medicalCaption}>
                Add your medical conditions, medications, and health history
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="View Medical History" 
                onPress={handleViewMedicalHistory}
                variant="primary"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Provider Connections Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Provider Connections</Text>
          <Card 
            title="Connected Providers"
            subtitle="Your healthcare providers"
            variant="outlined"
          >
            <View style={styles.providerContent}>
              <Text style={styles.providerText}>
                No healthcare providers connected yet
              </Text>
              <Text style={styles.providerCaption}>
                Connect to your healthcare providers to sync your health records
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Manage Connections" 
                onPress={handleManageConnections}
                variant="secondary"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <Card 
            title="App Preferences"
            subtitle="Customize your experience"
            variant="elevated"
          >
            <View style={styles.settingsContent}>
              <Text style={styles.settingsText}>
                Configure notifications, privacy settings, and app preferences
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Open Settings" 
                onPress={() => console.log('Open settings')}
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
  infoContent: {
    // Info content styling
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  infoLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  infoValue: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  medicalContent: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  medicalText: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  medicalCaption: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  providerContent: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  providerText: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
  },
  providerCaption: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  settingsContent: {
    // Settings content styling
  },
  settingsText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});
