import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Balances: undefined;
  Profile: undefined;
};

export type HomeStackParamList = {
  HomeMain: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  AddTransaction: undefined;
};

export type SignInScreenProps = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;
export type SignUpScreenProps = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'HomeMain'>,
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Home'>,
    NativeStackScreenProps<RootStackParamList>
  >
>;

export type AddTransactionScreenProps = NativeStackScreenProps<RootStackParamList, 'AddTransaction'>;

export type BalancesScreenProps = BottomTabScreenProps<MainTabParamList, 'Balances'>;
export type ProfileScreenProps = BottomTabScreenProps<MainTabParamList, 'Profile'>;
