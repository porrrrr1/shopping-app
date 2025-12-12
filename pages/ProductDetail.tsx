import { View, Text, ScrollView, Image, TouchableOpacity, StatusBar } from 'react-native'
import React from 'react'

const DetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params

  return (
    <View className='flex-1 bg-white'>
      <StatusBar barStyle='light-content' />
      <View className='relative'>
        <Image 
          className='w-full h-72' 
          source={{ uri: product.image }} 
          resizeMode='cover' 
        />
        <View className='absolute bottom-4 left-4'>
          <View className='bg-blue-400 rounded-full px-3 py-1.5'>
            <Text className='text-white text-xs font-medium tracking-wide uppercase'>
              สินค้าไอที
            </Text>
          </View>
        </View>
      </View>
      <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
        <View className='px-5 pt-5 pb-8'>
          <Text className='text-2xl font-semibold text-gray-900 mb-2'>
            {product.name}
          </Text>
          <Text className='text-xl text-gray-900 mb-6'>
            ฿{product.price.toLocaleString()}
          </Text>
          <View className='h-px bg-gray-100 mb-6' />
          <View className='mb-6'>
            <Text className='text-xs font-medium text-gray-400 uppercase tracking-wider mb-2'>
              รายละเอียด
            </Text>
            <Text className='text-gray-600 leading-6'>
              {product.description}
            </Text>
          </View>
        </View>
      </ScrollView>
      <View className='px-5 py-4 border-t border-gray-100'>
        <TouchableOpacity 
        onPress={()=> alert("เพิ่มสินค้าเรียบร้อย")}
          className='bg-blue-900 rounded-xl py-4 items-center'
          activeOpacity={0.8}
        >
          <Text className='text-white font-medium text-base'>
            เพิ่มลงตะกร้า
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default DetailScreen