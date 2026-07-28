import * as React from 'react';
import { SQLiteProvider, type SQLiteDatabase } from 'expo-sqlite';
import { ActivityIndicator, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Home from './screens/Home';
import { schemaSql } from './db/schema';

const Stack = createNativeStackNavigator();

async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ count: number }>(
    "SELECT count(*) as count FROM sqlite_master WHERE type='table' AND name='Categories'"
  );

  if (result && result.count > 0) {
    return; // DB already initialized, skip re-seeding
  }

  await db.execAsync(schemaSql);
}

export default function App() {
  return (
    <NavigationContainer>
      <React.Suspense
        fallback={
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
            <Text>Loading Database...</Text>
          </View>
        }
      >
        <SQLiteProvider
          databaseName="mySQLiteDB.db"
          onInit={migrateDbIfNeeded}
          useSuspense
        >
          <Stack.Navigator>
            <Stack.Screen
              name="Home"
              component={Home}
              options={{
                headerTitle: 'Spend Wise',
                headerLargeTitle: true,
              }}
            />
          </Stack.Navigator>
        </SQLiteProvider>
      </React.Suspense>
    </NavigationContainer>
  );
}