import { View, Text, StyleSheet,Pressable,useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADII, FONTS } from '../theme';

export default function ProfileScreen() {
const [theme, setTheme] = useState('light');
const [isFollowing, setIsFollowing] = useState(false);

const [expanded, setExpanded] = useState(false);

const currentTheme = COLORS[theme];

const { width } = useWindowDimensions();
const isLargeScreen = width > 500;

const toggleTheme = () => {
setTheme(theme === 'light' ? 'dark' : 'light');
};


  
return (
<View style={[styles.container, { backgroundColor: currentTheme.bg }]}>
<Pressable
onPress={toggleTheme}
style={styles.themeToggle}
>
<Ionicons
name={theme === 'light' ? 'moon' : 'sunny'}
size={28}
color={currentTheme.text}
/>
</Pressable>

<View style={[
styles.card,
{ backgroundColor: currentTheme.card,
padding: isLargeScreen ? SPACING.xl : SPACING.lg,
width: isLargeScreen ? '60%' : '85%',
}
]}>
<Ionicons
name="person-circle-outline"
size={isLargeScreen ? 100 : 80}
color={currentTheme.text}
/>

<Text style={[styles.name, { color: currentTheme.text }]}>
Şevval Uçar
</Text>

<Text style={[styles.role, { color: currentTheme.text }]}>
Mobile Developer
</Text>
{expanded && (
  <View style={styles.expandedContent}>
<View style={styles.infoRow}>
          <Ionicons name="location-sharp" size={20} color={currentTheme.text} />
          <Text style={[styles.infoText, { color: currentTheme.text }]}>
            İstanbul, Türkiye
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="information-circle-outline" size={20} color={currentTheme.text} />
          <Text style={[styles.infoText, { color: currentTheme.text }]}>    
            I am computer engineering student 🚀
          </Text>
        </View>
    </View>
 )}

<Pressable
  onPress={() => setExpanded(!expanded)}
  style={styles.expandButton}
>
  <Text style={[styles.expandText, { color: currentTheme.text }]}>
    {expanded ? 'Show Less' : 'Show More'}
  </Text>
  <Ionicons 
    name={expanded ? 'chevron-up' : 'chevron-down'} 
    size={20} 
    color={currentTheme.text} 
  />
</Pressable>

<Pressable
        onPress={() => setIsFollowing(!isFollowing)}
        style={[
          styles.followButton,
          { backgroundColor: isFollowing ? '#2a9d8f' : '#264653' } // Tıklanınca renk değişir
        ]}
      >
        <Text style={styles.followText}>
          {isFollowing ? 'Following' : 'Follow'}
        </Text>
      </Pressable>

<Pressable
  style={({ pressed }) => [
    styles.likeButton,
    { backgroundColor: pressed ? '#e63946' : '#ff6b6b' }
  ]}
  onPress={() => console.log('Profile Liked!')}
>
  <Ionicons name="heart" size={24} color="#fff" />
  <Text style={styles.likeText}>Like</Text>
</Pressable>
</View>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
themeToggle: {
    position: 'absolute',
top: 50,
right: 20,
padding: SPACING.sm,
},
card: {
borderRadius: RADII.md,
alignItems: 'center',
shadowColor: '#000',
shadowOpacity: 0.15,
shadowRadius: 8,
shadowOffset: { width: 0, height: 4 },
elevation: 6,
},
name: {
fontFamily: FONTS.bold,
fontSize: 24,
marginTop: SPACING.md,
},
role: {
fontFamily: FONTS.regular,
fontSize: 16,
marginTop: SPACING.sm,
opacity: 0.7,
},
likeButton: {
flexDirection: 'row',
alignItems: 'center',
paddingVertical: SPACING.sm,
paddingHorizontal: SPACING.lg,
borderRadius: 50,
marginTop: SPACING.md,
},
likeText: {
color: '#fff',
fontFamily: FONTS.bold,
fontSize: 16,
marginLeft: SPACING.sm,
},
followButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 16,
    marginBottom: 8, 
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 120, 
  },
  followText: {
    color: '#fff',
    fontFamily: 'MontserratBold',
    fontSize: 16,
  },
  infoRow: {
    flexDirection: 'row',      
    alignItems: 'center',      
    marginTop: SPACING.sm,    
  },
  infoText: {
    fontFamily: FONTS.regular, 
    fontSize: 14,              
    marginLeft: SPACING.sm,   
  },
  expandedContent: {
    marginTop: SPACING.md,
    alignItems: 'center',
    width: '100%',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
    padding: SPACING.sm,
  },
  expandText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    marginRight: 4,
  },
});