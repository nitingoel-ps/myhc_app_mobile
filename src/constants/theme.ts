export const theme = {
  colors: {
    primary: '#00838F',      // Teal - matches web app header
    secondary: '#34C759',    // Green - health and success
    background: '#F8F9FA',   // Light gray background
    surface: '#FFFFFF',       // White surface
    text: '#1C1C1E',         // Dark text
    textSecondary: '#8E8E93', // Secondary text
    border: '#E5E5EA',       // Light border
    error: '#FF3B30',        // Error red
    success: '#34C759',      // Success green
    warning: '#FF9500',      // Warning orange
    info: '#5AC8FA',         // Info blue
    
    // Additional colors from web app
    teal: '#00838F',         // Primary teal
    tealLight: '#E6F3F4',    // Light teal background
    red: '#FF3B30',          // Alert red
    orange: '#FF9500',       // Warning orange
    yellow: '#FFCC00',       // Warning yellow
    blue: '#007AFF',         // Info blue
    gray: '#8E8E93',         // Gray text
    grayLight: '#F2F2F7',    // Light gray background
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    title: {
      fontSize: 28,
      fontWeight: 'bold' as const,
      lineHeight: 34,
    },
    subtitle: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: 'normal' as const,
      lineHeight: 20,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal' as const,
      lineHeight: 16,
    },
    button: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 20,
    },
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};
