import React from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { authLogout } from '../app/actions';
import { IMG } from '../utils';

const ProfileScreen = () => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => dispatch(authLogout()),
      },
    ]);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#eef5eb',
      }}
    >
      <Image
        source={{
          uri: IMG.LOGO,
        }}
        style={{
          width: 200,
          height: 200,
        }}
      />
      <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 12 }}>
        Profile
      </Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          marginTop: 24,
          backgroundColor: '#b42318',
          paddingVertical: 12,
          paddingHorizontal: 18,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
