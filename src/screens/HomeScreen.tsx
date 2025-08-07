import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { StatusBarBackground } from '../components/common/StatusBarBackground';
import { theme } from '../constants/theme';

export const HomeScreen = () => {
  const handleAddHealthData = () => {
    console.log('Add health data pressed');
  };

  const handleViewReports = () => {
    console.log('View reports pressed');
  };

  const handleConnectProvider = () => {
    console.log('Connect provider pressed');
  };

  const handleChatWithAI = () => {
    console.log('Chat with AI pressed');
  };

    return (
    <SafeAreaView style={styles.container}>
      <StatusBarBackground />
      {/* Header Section - Matching web app */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Home</Text>
      </View>
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.greeting}>Welcome back, User!</Text>
          <Text style={styles.subtitle}>Here's your health overview for today.</Text>
        </View>
        
        {/* Health Awareness Score - Like web app */}
        <View style={styles.section}>
          <View style={styles.scoreCard}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNumber}>80</Text>
            </View>
            <View style={styles.scoreContent}>
              <Text style={styles.scoreTitle}>Health Awareness Score</Text>
              <Text style={styles.scoreDescription}>Based on your interactions with your Health Data.</Text>
            </View>
          </View>
        </View>
        
        {/* Summary Cards - 2x2 Grid like web app */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Overview</Text>
          <View style={styles.cardsGrid}>
            <Card variant="elevated" padding="medium" style={styles.summaryCard}>
              <View style={styles.cardContent}>
                <View style={[styles.cardIcon, { backgroundColor: theme.colors.tealLight }]}>
                  <Text style={[styles.cardIconText, { color: theme.colors.teal }]}>📅</Text>
                </View>
                <Text style={styles.cardNumber}>1</Text>
                <Text style={styles.cardLabel}>Upcoming Appts</Text>
              </View>
            </Card>
            
            <Card variant="elevated" padding="medium" style={styles.summaryCard}>
              <View style={styles.cardContent}>
                <View style={[styles.cardIcon, { backgroundColor: theme.colors.red + '20' }]}>
                  <Text style={[styles.cardIconText, { color: theme.colors.red }]}>⚠️</Text>
                </View>
                <Text style={styles.cardNumber}>8</Text>
                <Text style={styles.cardLabel}>Medication Alerts</Text>
              </View>
            </Card>
            
            <Card variant="elevated" padding="medium" style={styles.summaryCard}>
              <View style={styles.cardContent}>
                <View style={[styles.cardIcon, { backgroundColor: theme.colors.orange + '20' }]}>
                  <Text style={[styles.cardIconText, { color: theme.colors.orange }]}>🔍</Text>
                </View>
                <Text style={styles.cardNumber}>10</Text>
                <Text style={styles.cardLabel}>Recommended Tests</Text>
              </View>
            </Card>
            
            <Card variant="elevated" padding="medium" style={styles.summaryCard}>
              <View style={styles.cardContent}>
                <View style={[styles.cardIcon, { backgroundColor: theme.colors.blue + '20' }]}>
                  <Text style={[styles.cardIconText, { color: theme.colors.blue }]}>💡</Text>
                </View>
                <Text style={styles.cardNumber}>3</Text>
                <Text style={styles.cardLabel}>Health Priorities</Text>
              </View>
            </Card>
          </View>
        </View>

        {/* Appointments Section - Like web app */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Text style={styles.sectionHeaderIcon}>📅</Text>
              <Text style={styles.sectionTitle}>Appointments</Text>
            </View>
            <Text style={styles.viewAllLink}>View All</Text>
          </View>
          
          <Card variant="elevated" padding="medium">
            <View style={styles.appointmentCard}>
              <View style={styles.appointmentDate}>
                <Text style={styles.appointmentDay}>9</Text>
                <Text style={styles.appointmentMonth}>JUL</Text>
              </View>
              <View style={styles.appointmentDetails}>
                <Text style={styles.appointmentTitle}>Annual health check</Text>
                <Text style={styles.appointmentDoctor}>👨‍⚕️ Dr. Rebecca Smith</Text>
                <Text style={styles.appointmentTime}>🕐 12:00 PM</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Quick Actions Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.buttonGrid}>
            <Button 
              title="Add Health Data" 
              onPress={handleAddHealthData}
              variant="primary"
              fullWidth
            />
            <View style={styles.buttonSpacing} />
            <Button 
              title="View Reports" 
              onPress={handleViewReports}
              variant="outline"
              fullWidth
            />
          </View>
        </View>

        {/* Connect Provider Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connect Your Provider</Text>
          <Card 
            title="Link Your Health Records"
            subtitle="Securely connect to your healthcare provider"
            variant="outlined"
          >
            <View style={styles.providerContent}>
              <Text style={styles.providerText}>
                Connect to your healthcare provider to automatically sync your health records
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Connect Provider" 
                onPress={handleConnectProvider}
                variant="secondary"
                fullWidth
              />
            </View>
          </Card>
        </View>

        {/* AI Assistant Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Health Assistant</Text>
          <Card 
            title="Get Health Insights"
            subtitle="Ask questions about your health data"
            variant="elevated"
          >
            <View style={styles.aiContent}>
              <Text style={styles.aiText}>
                Get personalized health insights and answers to your questions
              </Text>
              <View style={styles.buttonSpacing} />
              <Button 
                title="Chat with AI" 
                onPress={handleChatWithAI}
                variant="primary"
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

  header: {
    backgroundColor: theme.colors.teal,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    marginTop: -44, // Extend header upward to cover the gap
    paddingTop: 44 + theme.spacing.sm, // Reduced padding for thinner header
  },
  headerTitle: {
    ...theme.typography.title,
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 20,
  },
  scrollView: {
    flex: 1,
  },
  welcomeSection: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
  },
  greeting: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  section: {
    padding: theme.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionHeaderIcon: {
    fontSize: 20,
    marginRight: theme.spacing.sm,
  },
  sectionTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  viewAllLink: {
    ...theme.typography.body,
    color: theme.colors.teal,
    fontWeight: '500',
  },
  scoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    ...theme.shadows.md,
  },
  scoreCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.teal,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  scoreNumber: {
    ...theme.typography.title,
    color: '#FFFFFF',
    fontSize: 24,
  },
  scoreContent: {
    flex: 1,
  },
  scoreTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  scoreDescription: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryCard: {
    width: '48%',
    marginBottom: theme.spacing.md,
  },
  cardContent: {
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  cardIconText: {
    fontSize: 20,
  },
  cardNumber: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 24,
    marginBottom: theme.spacing.xs,
  },
  cardLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appointmentDate: {
    backgroundColor: theme.colors.teal,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    alignItems: 'center',
    marginRight: theme.spacing.lg,
    minWidth: 60,
  },
  appointmentDay: {
    ...theme.typography.title,
    color: '#FFFFFF',
    fontSize: 20,
  },
  appointmentMonth: {
    ...theme.typography.caption,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  appointmentDetails: {
    flex: 1,
  },
  appointmentTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  appointmentDoctor: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  appointmentTime: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  buttonGrid: {
    // Button grid styling
  },
  buttonSpacing: {
    height: theme.spacing.sm,
  },
  providerContent: {
    // Provider content styling
  },
  providerText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  aiContent: {
    // AI content styling
  },
  aiText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.md,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});
