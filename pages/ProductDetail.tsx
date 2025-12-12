import { View, Text, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native'
import React from 'react'

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="light-content" />

      {/* Image Header */}
      <View className="relative">
        <Image
          className="w-full h-80"
          source={{ uri: product.image }}
          resizeMode="cover"
        />

        {/* Gradient Overlay */}
        <View className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Category Tag */}
        <View className="absolute bottom-4 left-4">
          <View className="bg-blue-500/90 rounded-full px-4 py-1.5 shadow-md">
            <Text className="text-white text-xs font-semibold tracking-wider">
              สินค้าไอที
            </Text>
          </View>
        </View>
      </View>

      {/* Product Detail */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-6 pb-16">

          {/* Product Name */}
          <Text className="text-2xl font-extrabold text-gray-900 mb-3 leading-snug">
            {product.name}
          </Text>

          {/* Price */}
          <Text className="text-3xl font-bold text-blue-700 mb-6">
            ฿{product.price.toLocaleString()}
          </Text>

          <View className="h-px bg-gray-200 mb-6" />

          {/* Description */}
          <View className="mb-6">
            <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              รายละเอียดสินค้า
            </Text>

            <View className="bg-gray-50 p-4 rounded-xl">
              <Text className="text-gray-700 leading-6">
                {product.description}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View className="px-5 py-4 border-t border-gray-100 bg-white shadow-lg">
        <TouchableOpacity
          onPress={() => alert("เพิ่มสินค้าเรียบร้อย")}
          className="bg-blue-700 rounded-2xl py-4 items-center active:bg-blue-800 shadow-md"
          activeOpacity={0.9}
        >
          <Text className="text-white font-semibold text-base">
            เพิ่มลงตะกร้า
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  )
}

export default DetailScreen
