import "../../global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import {styled} from "react-native-css";

const SafeAreaView = styled(RNSafeAreaView);
export default function App() {
    return (
        <SafeAreaView className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link href="/on_boarding" className="mt-4 rounded bg-primary text-white p-4">
                    Go to Onboarding
            </Link>
            <Link href="/(auth)/sign_in" className="mt-4 rounded bg-primary text-white p-4">
                Go to Sign in
            </Link>
            <Link href={{
                pathname: "/subscriptions/[id]",
                params:{id:"claude"},
            }} className="mt-4 rounded bg-primary text-white p-4">
                Claude Max Subscriptions
            </Link>
            <Link href="/app/subscriptions/spotify" className="mt-4 rounded bg-primary text-white p-4">
                Spotify Subscriptions
            </Link>
        </SafeAreaView>
    );
}