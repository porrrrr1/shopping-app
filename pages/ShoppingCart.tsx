import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import React from "react";
import { products } from "../data/items";

const ShoppingCart = () => {
  return (
    <ScrollView className="px-6 bg-gray-100">
      <Text className="text-center py-6 text-3xl font-extrabold text-gray-800">
        ตะกร้าของคุณ
      </Text>

      {products.slice(3, 6).map((p) => (
        <View
          key={p.id}
          className="mb-6 bg-white rounded-2xl shadow-md overflow-hidden"
        >
          {/* Image */}
          <View className="items-center bg-gray-50 p-4">
            <Image
              source={{ uri: p.image }}
              style={{ width: "65%", height: 180 }}
              resizeMode="cover"
              className="rounded-lg"
            />
          </View>

          {/* Content */}
          <View className="p-5">
            <View className="flex-row justify-between items-start mb-2">
              <Text className="text-xl font-semibold text-gray-900 flex-1">
                {p.name}
              </Text>

              <Text className="text-xl font-bold text-gray-800">x1</Text>
            </View>

            <Text className="text-lg font-bold text-red-700 mb-4">
              ฿{p.price.toLocaleString()}
            </Text>

            {/* Buttons Row */}
            <View className="flex-row justify-between items-center">

              {/* Quantity buttons */}
              <View className="flex-row items-center space-x-3">
                <TouchableOpacity className="bg-gray-200 px-3 py-1 rounded-full">
                  <Text className="text-lg font-bold">-</Text>
                </TouchableOpacity>

                <Text className="text-lg font-semibold">1</Text>

                <TouchableOpacity className="bg-gray-200 px-3 py-1 rounded-full">
                  <Text className="text-lg font-bold">+</Text>
                </TouchableOpacity>
              </View>

              {/* Delete */}
              <TouchableOpacity className="bg-red-500 px-4 py-2 rounded-full shadow">
                <Text className="text-white font-bold">ลบ</Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default ShoppingCart;
