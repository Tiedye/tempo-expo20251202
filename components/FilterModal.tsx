import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { X } from 'lucide-react-native';
import { FilterType } from '@/types/cat';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  filterType: FilterType | null;
  options: string[];
  selectedValue: string | null;
  onSelect: (value: string) => void;
}

export default function FilterModal({
  visible,
  onClose,
  filterType,
  options,
  selectedValue,
  onSelect
}: FilterModalProps) {
  if (!visible || !filterType) return null;

  const getTitle = () => {
    switch (filterType) {
      case 'breed':
        return 'Select Breed';
      case 'color':
        return 'Select Color';
      case 'tag':
        return 'Select Tag';
      default:
        return 'Select Filter';
    }
  };

  return (
    <View className="absolute inset-0 bg-black/50 z-50 justify-end">
      <TouchableOpacity 
        className="flex-1" 
        activeOpacity={1} 
        onPress={onClose}
      />
      <View className="bg-white rounded-t-3xl p-6 max-h-[70%]">
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-2xl font-bold text-gray-800">{getTitle()}</Text>
          <TouchableOpacity
            onPress={onClose}
            className="w-10 h-10 items-center justify-center bg-gray-100 rounded-full"
          >
            <X size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <ScrollView className="mb-4" showsVerticalScrollIndicator={false}>
          <TouchableOpacity
            onPress={() => {
              onSelect('');
              onClose();
            }}
            className={`p-4 rounded-2xl mb-2 ${
              !selectedValue ? 'bg-purple-100 border-2 border-purple-400' : 'bg-gray-50'
            }`}
          >
            <Text
              className={`text-base font-semibold ${
                !selectedValue ? 'text-purple-700' : 'text-gray-600'
              }`}
            >
              All {filterType === 'breed' ? 'Breeds' : filterType === 'color' ? 'Colors' : 'Tags'}
            </Text>
          </TouchableOpacity>

          {options.map((option) => (
            <TouchableOpacity
              key={option}
              onPress={() => {
                onSelect(option);
                onClose();
              }}
              className={`p-4 rounded-2xl mb-2 ${
                selectedValue === option
                  ? 'bg-purple-100 border-2 border-purple-400'
                  : 'bg-gray-50'
              }`}
            >
              <Text
                className={`text-base font-semibold ${
                  selectedValue === option ? 'text-purple-700' : 'text-gray-700'
                }`}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
