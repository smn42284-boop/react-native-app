import { View, Text } from "react-native";
import {Link, useLocalSearchParams} from "expo-router";

const subscription_details = () => {
    const {id} = useLocalSearchParams<{id:string}>();
  return (
    <View>
      <Text> Subscription Details: {id} </Text>
        <Link href="/">Go Back</Link>
    </View>
  );
};

export default subscription_details;