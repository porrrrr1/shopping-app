import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";

const Profile = () => {
  return (
    <ScrollView className="flex-1  p-5">
      <View className="items-center mt-16">
        <Image
          className="w-64 h-64 rounded-lg border-1 border-white shadow-md"
          source={{
            uri: "https://scontent.fbkk12-1.fna.fbcdn.net/v/t39.30808-1/434328036_1755276604959510_7785822941752992125_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=101&ccb=1-7&_nc_sid=e99d92&_nc_ohc=noMgP8m-auMQ7kNvwHkUjOF&_nc_oc=AdlZMgYtZ-5AdRzeClEECFt0ntDTPemh8apqUcKjpHm2RGKYMBLUHmyvHByIaU15NlWdHcCotjHLBVcLVprXRfvK&_nc_zt=24&_nc_ht=scontent.fbkk12-1.fna&_nc_gid=d-ze48sIpwB9X5mdnKrySw&oh=00_Afn7zYNU-yzBRrddUIhmXESFEBg_s9Tu9hWUUKkwBz1xAw&oe=6941439A",
          }}
        />
        <Text className="text-3xl font-bold mt-4">โปรไฟล์</Text>
        <Text className="text-gray-500 text-lg mt-1">รายละเอียดเกี่ยวกับคุณ</Text>

        <View className="w-full bg-white p-5 mt-6 rounded-2xl shadow">
          <Text className="text-xl font-semibold mb-3">ข้อมูลส่วนตัว</Text>
          <View className="py-2">
            <Text className="text-gray-600">Name</Text>
            <Text className="font-medium">ปรเมษฐ์</Text>
          </View>
          <View className="py-2">
            <Text className="text-gray-600">Lastname</Text>
            <Text className="font-medium">แซ่เฮ้า</Text>
          </View>
          <View className="py-2">
            <Text className="text-gray-600">Email</Text>
            <Text className="font-medium">porkrubpom@gmail.com</Text>
          </View>
          <View className="py-2">
            <Text className="text-gray-600">Address</Text>
            <Text className="font-medium">
              เลขที่ 173 หมู่ 5 ต.สามง่าม อ.ดอนตูม จ.นครปฐม 
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Profile;