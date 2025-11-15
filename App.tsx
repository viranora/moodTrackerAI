// App.tsx
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { EntriesProvider } from './src/context/EntriesContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { StatusBar } from 'react-native';

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F7F9FC', 
  },
};

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9FC" />
      <PaperProvider
        settings={{
          icon: (props) => <Icon {...props} />,
        }}
      >
        <EntriesProvider>
          <NavigationContainer theme={AppTheme}>
            <AppNavigator />
          </NavigationContainer>
        </EntriesProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;