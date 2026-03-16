import { StatusBar, useColorScheme } from 'react-native';
import {
  SafeAreaProvider
} from 'react-native-safe-area-context';
import { Typography } from './src/components/typography/Typography';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Typography variant='body'> hello <Typography variant='title'> Hoàng</Typography></Typography>
    </SafeAreaProvider>
  );
}

export default App;
