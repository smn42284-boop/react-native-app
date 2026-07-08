import { View, Text } from "react-native";
import {Link} from "expo-router";

const sign_in = () => {
  return (
    <View>
      <Text>Sign In </Text>
        <Link href="/(auth)/sign_up"></Link>

    </View>
  );
};

export default sign_in;