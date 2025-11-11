import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View, StyleSheet } from 'react-native';

type RouteType = '/(tabs)' | '/(tabs)/search' | '/(tabs)/wishlist' | '/(tabs)/application' | '/(tabs)/profile';
type IconType = 'home' | 'search' | 'heart' | 'document-text' | 'person';

const MENU_ITEMS: Array<{
  title: string;
  icon: IconType;
  route: RouteType;
}> = [
  { title: 'Home', icon: 'home', route: '/(tabs)' },
  { title: 'Search', icon: 'search', route: '/(tabs)/search' },
  { title: 'Wishlist', icon: 'heart', route: '/(tabs)/wishlist' },
  { title: 'Application', icon: 'document-text', route: '/(tabs)/application' },
  { title: 'Profile', icon: 'person', route: '/(tabs)/profile' },
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function AnimatedSidebar({ visible, onClose }: Props) {
  const router = useRouter();
  const currentPath = usePathname();
  const translateX = useRef(new Animated.Value(-280)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
          damping: 25,
          mass: 1,
          stiffness: 200,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(translateX, {
          toValue: -280,
          useNativeDriver: true,
          damping: 25,
          mass: 1,
          stiffness: 200,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleNavigation = (route: RouteType) => {
    onClose();
    router.replace(route);
  };

  if (!visible) return null;

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.overlay, { opacity }]}>
        <TouchableOpacity
          style={{ flex: 1 }}
          activeOpacity={1}
          onPress={onClose}
        />
      </Animated.View>

      <Animated.View style={[styles.sidebar, { transform: [{ translateX }] }]}>
        <View style={styles.menuHeader}>
          <Text style={styles.menuTitle}>Menu</Text>
        </View>

        {MENU_ITEMS.map((item) => {
          const isActive = currentPath === item.route || 
                        (item.route === '/(tabs)' && currentPath === '/(tabs)/index');
          return (
            <TouchableOpacity
              key={item.route}
              onPress={() => handleNavigation(item.route)}
              style={[
                styles.menuItem,
                isActive && styles.menuItemActive,
              ]}
            >
              <Ionicons 
                name={isActive ? item.icon : `${item.icon}-outline`}
                size={24} 
                color={isActive ? "#2563EB" : "#4B5563"}
                style={styles.menuIcon} 
              />
              <Text style={[
                styles.menuText,
                isActive && styles.menuTextActive
              ]}>
                {item.title}
              </Text>
            </TouchableOpacity>
          );
        })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#fff',
    paddingTop: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
  },
  menuHeader: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 4,
  },
  menuItemActive: {
    backgroundColor: '#EFF6FF',
  },
  menuIcon: {
    marginRight: 16,
    width: 24,
    textAlign: 'center',
  },
  menuText: {
    fontSize: 16,
    color: '#4B5563',
  },
  menuTextActive: {
    color: '#2563EB',
    fontWeight: '600',
  },
});
