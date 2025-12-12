import {
  ScrollView,
  Image,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { products } from "../data/items";

const MainPage = ({ navigation }: any) => {
  return (
    <ScrollView className="bg-gray-100">
      <View className="flex-1 px-5 pt-6 pb-20">

        {/* Welcome Text */}
        <Text className="text-blue-700 font-extrabold text-3xl mb-5">
          Welcome 👋
        </Text>

        {/* Product List */}
        {products.map((p) => (
          <TouchableOpacity
            key={p.id}
            onPress={() => navigation.navigate("ProductDetail", { product: p })}
            activeOpacity={0.9}
          >
            <View className="mb-6 bg-white rounded-2xl shadow-md overflow-hidden">

              {/* Image */}
              <View className="items-center bg-gray-50 p-4">
                <Image
                  source={{ uri: p.image }}
                  style={{ width: "70%", height: 220 }}
                  resizeMode="contain"
                />
              </View>

              {/* Info */}
              <View className="p-4">
                <View className="flex-row justify-between mb-1">
                  <Text className="text-xl font-semibold text-gray-900 flex-1">
                    {p.name}
                  </Text>
                  <Text className="text-lg font-bold text-red-700">
                    ฿{p.price.toLocaleString()}
                  </Text>
                </View>

                {/* Bottom Row */}
                <View className="flex-row items-center gap-2 mt-2">
                  <Text className="text-sm text-white bg-amber-600 px-3 py-0.5 rounded-lg">
                    ส่งฟรี
                  </Text>
                  <Text className="text-sm text-gray-500">
                    ขายได้ {Math.floor(Math.random() * 10000)} ชิ้น
                  </Text>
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
