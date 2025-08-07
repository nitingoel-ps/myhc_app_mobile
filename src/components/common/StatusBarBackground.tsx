import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { theme } from '../../constants/theme';

interface StatusBarBackgroundProps {
  backgroundColor?: string;
}

export const StatusBarBackground: React.FC<StatusBarBackgroundProps> = ({ 
  backgroundColor = theme.colors.teal 
}) => {
  if (Platform.OS !== 'ios') {
    return null;
  }

  return (
    <View 
      style={[
        styles.statusBarBackground, 
        { backgroundColor }
      ]} 
    />
  );
};

const styles = StyleSheet.create({
  statusBarBackground: {
    height: 88, // iOS status bar height + safe area + header height
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
  },
});
