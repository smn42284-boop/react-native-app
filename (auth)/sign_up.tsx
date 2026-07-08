import { View, Text } from "react-native";
import {Link} from "expo-router";

const sign_up = () => {
  return (
    <View>
      <Text> Sign Up </Text>
        <Link href="/(auth)/sign_in">Sign In Here!</Link>
    </View>
  );
};

export default sign_up;