import "../../global.css"
import { Text, View } from "react-native";
import {Link} from "expo-router";
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import {styled} from "react-native-css";

const SafeAreaView = styled(RNSafeAreaView);
export default function App() {
    return (
        <SafeAreaView className="flex-1  bg-background p-5">
            <Text className="text-5xl font-sans-extrabold">
                Home
            </Text>

            <Link href="/on_boarding" className="font-sans-bold mt-4 rounded bg-primary text-white p-4">
                    Go to Onboarding
            </Link>
            <Link href="/(auth)/sign_in" className="font-sans-bold mt-4 rounded bg-primary text-white p-4">
                Go to Sign in
            </Link>
            <Link href={{
                pathname: "/subscriptions/[id]",
                params:{id:"claude"},
            }} className="font-sans-bold mt-4 rounded bg-primary text-white p-4">
                Claude Max Subscriptions
            </Link>
            <Link href="/app/subscriptions/spotify" className="font-sans-bold mt-4 rounded bg-primary text-white p-4">
                Spotify Subscriptions
            </Link>
        </SafeAreaView>
    );
}