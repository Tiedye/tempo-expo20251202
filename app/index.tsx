import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Filter, Cat } from 'lucide-react-native';
import { CAT_PHOTOS, BREEDS, COLORS, ALL_TAGS } from '@/data/cats';
import { CatPhoto, FilterType } from '@/types/cat';
import GalleryGrid from '@/components/GalleryGrid';
import PhotoViewer from '@/components/PhotoViewer';
import FilterModal from '@/components/FilterModal';

export default function HomeScreen() {
  const [selectedBreed, setSelectedBreed] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [currentFilterType, setCurrentFilterType] = useState<FilterType | null>(null);

  const filteredPhotos = useMemo(() => {
    return CAT_PHOTOS.filter((photo) => {
      if (selectedBreed && photo.breed !== selectedBreed) return false;
      if (selectedColor && photo.color !== selectedColor) return false;
      if (selectedTag && !photo.tags.includes(selectedTag)) return false;
      return true;
    });
  }, [selectedBreed, selectedColor, selectedTag]);

  const handlePhotoPress = (photo: CatPhoto, index: number) => {
    setSelectedPhotoIndex(index);
    setViewerVisible(true);
  };

  const openFilterModal = (type: FilterType) => {
    setCurrentFilterType(type);
    setFilterModalVisible(true);
  };

  const handleFilterSelect = (value: string) => {
    if (currentFilterType === 'breed') {
      setSelectedBreed(value || null);
    } else if (currentFilterType === 'color') {
      setSelectedColor(value || null);
    } else if (currentFilterType === 'tag') {
      setSelectedTag(value || null);
    }
  };

  const activeFiltersCount =
    (selectedBreed ? 1 : 0) + (selectedColor ? 1 : 0) + (selectedTag ? 1 : 0);

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-purple-50 to-pink-50">
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View className="px-6 pt-4 pb-3">
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-row items-center">
            <View className="w-12 h-12 bg-purple-400 rounded-2xl items-center justify-center mr-3">
              <Cat size={28} color="#fff" />
            </View>
            <View>
              <Text className="text-3xl font-bold text-gray-800">Cat Gallery</Text>
              <Text className="text-sm text-gray-500">
                {filteredPhotos.length} adorable cats
              </Text>
            </View>
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row -mx-6 px-6"
        >
          <TouchableOpacity
            onPress={() => openFilterModal('breed')}
            className={`mr-3 px-5 py-3 rounded-2xl flex-row items-center ${
              selectedBreed
                ? 'bg-purple-500 shadow-lg'
                : 'bg-white border-2 border-purple-200'
            }`}
          >
            <Filter
              size={16}
              color={selectedBreed ? '#fff' : '#9333ea'}
              style={{ marginRight: 6 }}
            />
            <Text
              className={`font-semibold ${
                selectedBreed ? 'text-white' : 'text-purple-700'
              }`}
            >
              {selectedBreed || 'Breed'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openFilterModal('color')}
            className={`mr-3 px-5 py-3 rounded-2xl flex-row items-center ${
              selectedColor
                ? 'bg-pink-500 shadow-lg'
                : 'bg-white border-2 border-pink-200'
            }`}
          >
            <Filter
              size={16}
              color={selectedColor ? '#fff' : '#ec4899'}
              style={{ marginRight: 6 }}
            />
            <Text
              className={`font-semibold ${
                selectedColor ? 'text-white' : 'text-pink-700'
              }`}
            >
              {selectedColor || 'Color'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openFilterModal('tag')}
            className={`mr-3 px-5 py-3 rounded-2xl flex-row items-center ${
              selectedTag
                ? 'bg-indigo-500 shadow-lg'
                : 'bg-white border-2 border-indigo-200'
            }`}
          >
            <Filter
              size={16}
              color={selectedTag ? '#fff' : '#6366f1'}
              style={{ marginRight: 6 }}
            />
            <Text
              className={`font-semibold ${
                selectedTag ? 'text-white' : 'text-indigo-700'
              }`}
            >
              {selectedTag || 'Tags'}
            </Text>
          </TouchableOpacity>

          {activeFiltersCount > 0 && (
            <TouchableOpacity
              onPress={() => {
                setSelectedBreed(null);
                setSelectedColor(null);
                setSelectedTag(null);
              }}
              className="px-5 py-3 rounded-2xl bg-gray-200"
            >
              <Text className="font-semibold text-gray-700">Clear All</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>

      {/* Gallery */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {filteredPhotos.length > 0 ? (
          <GalleryGrid photos={filteredPhotos} onPhotoPress={handlePhotoPress} />
        ) : (
          <View className="flex-1 items-center justify-center py-20">
            <Cat size={64} color="#d1d5db" />
            <Text className="text-gray-400 text-lg font-semibold mt-4">
              No cats found
            </Text>
            <Text className="text-gray-400 text-sm mt-2">
              Try adjusting your filters
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Photo Viewer Modal */}
      <PhotoViewer
        visible={viewerVisible}
        photos={filteredPhotos}
        initialIndex={selectedPhotoIndex}
        onClose={() => setViewerVisible(false)}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filterType={currentFilterType}
        options={
          currentFilterType === 'breed'
            ? BREEDS
            : currentFilterType === 'color'
            ? COLORS
            : ALL_TAGS
        }
        selectedValue={
          currentFilterType === 'breed'
            ? selectedBreed
            : currentFilterType === 'color'
            ? selectedColor
            : selectedTag
        }
        onSelect={handleFilterSelect}
      />
    </SafeAreaView>
  );
}