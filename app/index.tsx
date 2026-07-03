import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={vintage.page}>
      <View style={vintage.card}>

        {/* Header bar */}
        <View style={vintage.topBar}>
          <Text style={vintage.topBarText}>INDEX</Text>
        </View>

        {/* Title block */}
        <View style={vintage.titleBlock}>
          <Text style={vintage.eyebrow}>Est. — Stack Navigation</Text>
          <Text style={vintage.title}>Mobile App</Text>
          <View style={vintage.divider} />

          {/* Menu */}
          <View style={vintage.menu}>
            <Text style={vintage.menuItem}>Header 1</Text>
            <Link href="/education" style={vintage.menuItem}>Education</Link>
            <Link href="/contact" style={[vintage.menuItem, { borderBottomWidth: 0 }]}>Contact</Link>
          </View>
        </View>

        {/* Body */}
        <View style={vintage.body}>
          <Text style={vintage.paragraph}>
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem aliquid laudantium."
          </Text>

          <View style={vintage.photoFrame}>
            <Image
              source={require('./image/cartoon.jpg')}
              style={vintage.photo}
              resizeMode="cover"
            />
            <Text style={vintage.caption}>~ memories, vol. I ~</Text>
          </View>
        </View>

      </View>
    </View>
  );
}

const vintage = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#d8c6a0',
    padding: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#e3d2ab',
    borderRadius: 6,
    borderWidth: 3,
    borderColor: '#6b4a26',
    overflow: 'hidden',
  },
  topBar: {
    backgroundColor: '#6b4a26',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  topBarText: {
    color: '#e3d2ab',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 2,
  },
  titleBlock: {
    paddingVertical: 28,
    paddingHorizontal: 18,
    borderBottomWidth: 3,
    borderBottomColor: '#6b4a26',
    alignItems: 'center',
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#8a5f33',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 27,
    fontStyle: 'italic',
    fontWeight: '600',
    color: '#3e2912',
    marginBottom: 6,
  },
  divider: {
    width: 70,
    height: 2,
    backgroundColor: '#8a5f33',
    marginBottom: 20,
  },
  menu: {
    width: '100%',
    backgroundColor: '#f0e4c4',
    borderWidth: 1,
    borderColor: '#4a3318',
    borderRadius: 2,
    padding: 4,
  },
  menuItem: {
    fontSize: 13,
    letterSpacing: 0.5,
    color: '#3e2912',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#8a5f33',
    borderStyle: 'dotted',
  },
  body: {
    padding: 18,
  },
  paragraph: {
    fontSize: 13,
    lineHeight: 22,
    fontStyle: 'italic',
    color: '#5a4427',
    marginBottom: 18,
  },
  photoFrame: {
    backgroundColor: '#f0e4c4',
    padding: 10,
    paddingBottom: 22,
    borderWidth: 1,
    borderColor: '#4a3318',
    transform: [{ rotate: '-1deg' }],
    alignItems: 'center',
  },
  photo: {
    width: '100%',
    height: 220,
  },
  caption: {
    fontSize: 11,
    color: '#6b4a26',
    letterSpacing: 0.5,
    marginTop: 10,
  },
});