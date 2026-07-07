import { StyleSheet, Text, View } from "react-native";
import { vintageColors } from "../style/style";

export default function Contact() {
  return (
    <View style={styles.page}>
      <View style={styles.card}>

        <View style={styles.topBar}>
          <Text style={styles.topBarText}>CONTACT</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.eyebrow}>Get in touch</Text>
          <Text style={styles.name}>Contact Me</Text>
          <View style={styles.divider} />

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Phone</Text>
            <Text style={styles.infoValue}>088-654/2795</Text>
          </View>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: vintageColors.page,
    padding: 12,
  },
  card: {
    flex: 1,
    backgroundColor: vintageColors.card,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: vintageColors.border,
    overflow: 'hidden',
  },
  topBar: {
    backgroundColor: vintageColors.border,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  topBarText: {
    color: vintageColors.page,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 2,
  },
  body: {
    padding: 24,
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 3,
    color: vintageColors.accent,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  name: {
    fontSize: 26,
    fontStyle: 'italic',
    fontWeight: '600',
    color: vintageColors.textDark,
    marginBottom: 6,
  },
  divider: {
    width: 70,
    height: 2,
    backgroundColor: vintageColors.accent,
    marginBottom: 24,
  },
  infoBox: {
    width: '100%',
    backgroundColor: vintageColors.cardLight,
    borderWidth: 1,
    borderColor: vintageColors.borderDark,
    borderRadius: 2,
    paddingVertical: 16,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 11,
    letterSpacing: 2,
    color: vintageColors.accent,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 18,
    color: vintageColors.textDark,
    letterSpacing: 1,
  },
});