import { icons } from "@/constants/icons";
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";
export default function TabsLayout() {
  return (
    <Tabs
        screenOptions={{
            tabBarShowLabel: false,
            tabBarItemStyle: {
                flex: undefined,
                justifyContent: 'center',
                alignItems: 'center',
                width: 10,
                padding: 0,
                height: '100%',
            },
            tabBarStyle: {
                backgroundColor: 'blue',
                borderRadius: 50,
                marginHorizontal: 20,
                marginBottom: 36,
                height: 68,
                width: '80%',   
                position: 'absolute',
                left: '10%',
                right: '10%',
                overflow: "visible",
                borderWidth: 0,
                justifyContent: 'center',
                alignItems: 'stretch',
                // paddingTop: 0,
                // paddingBottom: -10000,
                paddingLeft: 20,
                paddingRight: 20,
                paddingHorizontal: 8,
                borderTopWidth: 0,
            }
        }}
    >
      <Tabs.Screen name="index" options={{
         headerShown: false, title: 'Home',
         tabBarShowLabel: false,
         tabBarIcon: ({ color, size , focused}) => (
            focused ? (
                
                    <View className="bg-yellow-200 min-h-16 mx-4 px-3 py-2 rounded-full flex-row items-center gap-2 min-w-[100px]">
                        <Image source={icons.home} style={{ width: 20, height: 20 }} contentFit="contain" />
                        <Text className="text-black text-md">Home</Text>
                    </View>
                
            ) : (
                
                    <View className="bg-red max-width-[10px]">
                        <Image source={icons.home} style={{ width: size, height: size }} contentFit="contain" className="text-white"/>
                    </View>
                
            )
         )
         }} />
      <Tabs.Screen name="chat" options={{
         headerShown: false, title: 'Chat',
         tabBarShowLabel: false,
         tabBarIcon: ({ color, size , focused}) => (
            focused ? (
                <>
                    <View className="bg-yellow-200 min-h-16 px-3 py-2 rounded-full flex-row items-center gap-2 min-w-[100px]">
                        <Image source={icons.home} style={{ width: 20, height: 20 }} contentFit="contain" />
                        <Text className="text-black text-md">Home</Text>
                    </View>
                </>
            ) : (
                <>
                    <View className="bg-red">
                        <Image source={icons.home} style={{ width: size, height: size }} contentFit="contain" className="text-white"/>
                    </View>
                </>
            )
         )
         }}  />
      <Tabs.Screen name="discover" options={{
         headerShown: false, title: 'Discover',
         tabBarShowLabel: false,
         tabBarIcon: ({ color, size , focused}) => (
            focused ? (
                <>
                    <View className="bg-yellow-200 min-h-16 px-3 py-2 rounded-full flex-row items-center gap-2 min-w-[100px]">
                        <Image source={icons.home} style={{ width: 20, height: 20 }} contentFit="contain" />
                        <Text className="text-black text-md">Home</Text>
                    </View>
                </>
            ) : (
                <>
                    <View className="bg-red">
                        <Image source={icons.home} style={{ width: size, height: size }} contentFit="contain" className="text-white"/>
                    </View>
                </>
            )
         )
         }}  />
      <Tabs.Screen name="profile" options={{
         headerShown: false, title: 'Profile',
         tabBarShowLabel: false,
         tabBarIcon: ({ color, size , focused}) => (
            focused ? (
                <>
                    <View className="bg-yellow-200 min-h-16 px-3 py-2 rounded-full flex-row items-center gap-2 min-w-[100px]">
                        <Image source={icons.home} style={{ width: 20, height: 20 }} contentFit="contain" />
                        <Text className="text-black text-md">Home</Text>
                    </View>
                </>
            ) : (
                <>
                    <View className="bg-red">
                        <Image source={icons.home} style={{ width: size, height: size }} contentFit="contain" className="text-white"/>
                    </View>
                </>
            )
         )
         }}  />
    </Tabs>
  );
}   