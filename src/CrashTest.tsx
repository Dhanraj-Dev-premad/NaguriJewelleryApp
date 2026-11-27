import React from 'react';
import {View, Button} from 'react-native';
import crashlytics from '@react-native-firebase/crashlytics';

const CrashTest = () => {

  const testCrash = () => {
    crashlytics().crash();
  };

  const testError = () => {
    crashlytics().recordError(
      new Error('Testing Crashlytics non-fatal error'),
    );
  };

  return (
    <View>
      <Button title="Test Crash" onPress={testCrash} />

      <Button title="Test Error" onPress={testError} />
    </View>
  );
};

export default CrashTest;