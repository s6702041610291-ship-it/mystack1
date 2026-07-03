import { StyleSheet } from 'react-native';

export const vintageColors = {
  page: '#d8c6a0',
  card: '#e3d2ab',
  cardLight: '#f0e4c4',
  border: '#6b4a26',
  borderDark: '#4a3318',
  textDark: '#3e2912',
  textMuted: '#5a4427',
  accent: '#8a5f33',
};

export const mainStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: vintageColors.page,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: vintageColors.textDark,
    fontStyle: 'italic',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: vintageColors.border,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});

