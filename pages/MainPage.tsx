import {
  ScrollView,
  Image,
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import React from "react";
import { products } from "../data/items";

const MainPage = ({ navigation }: any) => {
  return (
    <ScrollView>
      <View className="flex-1 justify-center">
        <Text className="text-blue-600 font-bold text-xl mb-2 mt-2">
          Welcome
        </Text>
        {products.map((p) => (
          <TouchableOpacity
            key={p.id}
            onPress={() => navigation.navigate("ProductDetail", { product: p })}
          >
            <View className="mb-6">
              <View className="bg-white rounded-lg shadow-lg overflow-hidden">
                <View className="flex justify-center items-center">
                  <Image
                    source={{ uri: p.image }}
                    style={{ width: "50%", height: 250 }}
                    resizeMode="cover"
                  />
                </View>
                <View className="p-4">
                  <View className="flex-row justify-between">
                    <Text className="text-xl font-semibold text-gray-800 mb-2">
                      {p.name}
                    </Text>
                    <Text className="text-lg font-bold text-red-800 ">
                      ฿{p.price.toLocaleString()}
                    </Text>
                  </View>
                  <View className="flex-row gap-2">
                    <Text className="text-sm text-white bg-amber-600 px-3 rounded-lg">
                      ส่งฟรี
                    </Text>
                    <Text className="text-sm text-gray-600">
                      ขายได้ {Math.floor(Math.random() * 1000)} ชิ้น
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default MainPage;
