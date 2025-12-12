import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import React from "react";

const Profile = () => {
  return (
    <ScrollView className="flex-1 p-5 bg-gray-100">
      <View className="items-center mt-14">

        {/* Profile Image */}
        <Image
          className="w-40 h-40 rounded-full border-4 border-white shadow-lg"
          source={{
            uri: "https://scontent.fbkk12-1.fna.fbcdn.net/v/t39.30808-1/434328036_1755276604959510_7785822941752992125_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=101&ccb=1-7&_nc_sid=e99d92&_nc_ohc=noMgP8m-auMQ7kNvwHkUjOF&_nc_oc=AdlZMgYtZ-5AdRzeClEECFt0ntDTPemh8apqUcKjpHm2RGKYMBLUHmyvHByIaU15NlWdHcCotjHLBVcLVprXRfvK&_nc_zt=24&_nc_ht=scontent.fbkk12-1.fna&_nc_gid=d-ze48sIpwB9X5mdnKrySw&oh=00_Afn7zYNU-yzBRrddUIhmXESFEBg_s9Tu9hWUUKkwBz1xAw&oe=6941439A",
          }}
        />

        {/* Title */}
        <Text className="text-3xl font-extrabold mt-4 text-gray-800">โปรไฟล์</Text>
        <Text className="text-gray-500 text-base mt-1">
          รายละเอียดเกี่ยวกับคุณ
        </Text>

        {/* Edit Button */}
        <TouchableOpacity className="mt-4 bg-blue-500 px-6 py-2 rounded-full shadow-md active:bg-blue-600">
          <Text className="text-white font-bold">แก้ไขโปรไฟล์</Text>
        </TouchableOpacity>

        {/* Personal Info Box */}
        <View className="w-full bg-white p-6 mt-8 rounded-3xl shadow-lg">
          <Text className="text-xl font-bold mb-4 text-gray-800">
            ข้อมูลส่วนตัว
          </Text>

          <View className="py-2">
            <Text className="text-gray-500">Name</Text>
            <Text className="text-lg font-semibold text-gray-800">ปรเมษฐ์</Text>
          </View>

          <View className="py-2">
            <Text className="text-gray-500">Lastname</Text>
            <Text className="text-lg font-semibold text-gray-800">แซ่เฮ้า</Text>
          </View>

          <View className="py-2">
            <Text className="text-gray-500">Email</Text>
            <Text className="text-lg font-semibold text-gray-800">
              porkrubpom@gmail.com
            </Text>
          </View>

          <View className="py-2">
            <Text className="text-gray-500">Address</Text>
            <Text className="text-lg font-semibold text-gray-800">
              เลขที่ 173 หมู่ 5 ต.สามง่าม อ.ดอนตูม จ.นครปฐม
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default Profile;
