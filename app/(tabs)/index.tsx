import { icons } from "@/constants/icons";
import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center bg-black"
    >
      <Text className="text-2xl font-bold text-gray-800">Hello react native!</Text>
      <View className="flex-row items-center gap-2 bg-blue-500">
        <Image
          source={icons.chat}
          style={{ width: 24, height: 24 }}
          contentFit="contain"
        />
      </View>
    </View>
  );
}
