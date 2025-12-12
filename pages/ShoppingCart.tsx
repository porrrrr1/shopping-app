import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { products } from "../data/items";

const ShoppingCart = () => {
  return (
    <ScrollView className="px-10">
      <View className="">
        <Text className="text-center p-5 text-2xl font-bold">ตะกร้าของคุณ</Text>
        {products.slice(3, 6).map((p) => (
          <TouchableOpacity key={p.id}>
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
                    <Text className="text-xl font-semibold text-gray-800 mb-2">
                      x1
                    </Text>
                  </View>
                  <Text className="text-lg font-bold text-red-800 ">
                    ฿{p.price.toLocaleString()}
                  </Text>
                  {/* <Text className="text-sm text-gray-600">{p.description}</Text> */}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default ShoppingCart;
