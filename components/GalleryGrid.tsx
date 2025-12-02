import React from 'react';
import { View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { CatPhoto } from '@/types/cat';

interface GalleryGridProps {
  photos: CatPhoto[];
  onPhotoPress: (photo: CatPhoto, index: number) => void;
}

const { width } = Dimensions.get('window');
const SPACING = 12;
const NUM_COLUMNS = 2;
const ITEM_SIZE = (width - SPACING * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

export default function GalleryGrid({ photos, onPhotoPress }: GalleryGridProps) {
  return (
    <View className="flex-row flex-wrap px-3 pt-3">
      {photos.map((photo, index) => (
        <Animated.View
          key={photo.id}
          entering={FadeIn.delay(index * 50).duration(400)}
          style={{
            width: ITEM_SIZE,
            height: ITEM_SIZE,
            margin: SPACING / 2,
          }}
        >
          <TouchableOpacity
            onPress={() => onPhotoPress(photo, index)}
            activeOpacity={0.8}
            className="flex-1 rounded-3xl overflow-hidden bg-gray-100 shadow-lg"
          >
            <Image
              source={{ uri: photo.url }}
              className="w-full h-full"
              resizeMode="cover"
            />
            <View className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
              <Text className="text-white font-bold text-sm" numberOfLines={1}>
                {photo.breed}
              </Text>
              <Text className="text-white/80 text-xs" numberOfLines={1}>
                {photo.color}
              </Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      ))}
    </View>
  );
}
