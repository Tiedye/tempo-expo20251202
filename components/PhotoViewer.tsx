import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  Modal,
  ScrollView,
  Share as RNShare,
} from 'react-native';
import { X, ChevronLeft, ChevronRight, Share2, ZoomIn } from 'lucide-react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import { CatPhoto } from '@/types/cat';

interface PhotoViewerProps {
  visible: boolean;
  photos: CatPhoto[];
  initialIndex: number;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');

export default function PhotoViewer({
  visible,
  photos,
  initialIndex,
  onClose,
}: PhotoViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const currentPhoto = photos[currentIndex];

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleShare = async () => {
    try {
      await RNShare.share({
        message: `Check out this adorable ${currentPhoto.breed} cat! ${currentPhoto.description}`,
        url: currentPhoto.url,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View className="flex-1 bg-black">
        {/* Header */}
        <View className="absolute top-0 left-0 right-0 z-10 pt-12 px-4 pb-4 bg-gradient-to-b from-black/80 to-transparent">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity
              onPress={onClose}
              className="w-12 h-12 items-center justify-center bg-white/20 rounded-full"
            >
              <X size={24} color="#fff" />
            </TouchableOpacity>
            <Text className="text-white font-bold text-lg">
              {currentIndex + 1} / {photos.length}
            </Text>
            <TouchableOpacity
              onPress={handleShare}
              className="w-12 h-12 items-center justify-center bg-white/20 rounded-full"
            >
              <Share2 size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main Image */}
        <ScrollView
          contentContainerStyle={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          maximumZoomScale={3}
          minimumZoomScale={1}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        >
          <Animated.View entering={FadeIn.duration(300)}>
            <Image
              source={{ uri: currentPhoto.url }}
              style={{ width, height: height * 0.6 }}
              resizeMode="contain"
            />
          </Animated.View>
        </ScrollView>

        {/* Navigation Arrows */}
        <View className="absolute left-4 right-4 top-1/2 flex-row justify-between pointer-events-none">
          {currentIndex > 0 && (
            <TouchableOpacity
              onPress={handlePrevious}
              className="w-14 h-14 items-center justify-center bg-white/30 rounded-full pointer-events-auto"
            >
              <ChevronLeft size={28} color="#fff" />
            </TouchableOpacity>
          )}
          <View className="flex-1" />
          {currentIndex < photos.length - 1 && (
            <TouchableOpacity
              onPress={handleNext}
              className="w-14 h-14 items-center justify-center bg-white/30 rounded-full pointer-events-auto"
            >
              <ChevronRight size={28} color="#fff" />
            </TouchableOpacity>
          )}
        </View>

        {/* Bottom Info */}
        <Animated.View
          entering={SlideInRight.delay(200)}
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 pb-8"
        >
          <Text className="text-white font-bold text-2xl mb-2">
            {currentPhoto.breed}
          </Text>
          <Text className="text-white/90 text-base mb-3">
            {currentPhoto.description}
          </Text>
          <View className="flex-row items-center mb-2">
            <View className="bg-purple-500/30 px-3 py-1 rounded-full mr-2">
              <Text className="text-purple-200 font-semibold text-sm">
                {currentPhoto.color}
              </Text>
            </View>
            {currentPhoto.tags.slice(0, 3).map((tag) => (
              <View key={tag} className="bg-white/20 px-3 py-1 rounded-full mr-2">
                <Text className="text-white text-sm">#{tag}</Text>
              </View>
            ))}
          </View>
          <Text className="text-white/60 text-xs mt-2">
            Pinch to zoom • Swipe to navigate
          </Text>
        </Animated.View>
      </View>
    </Modal>
  );
}
