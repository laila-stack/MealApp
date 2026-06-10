import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  TextInput,
} from 'react-native';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

// Catégories par cuisine du monde → mappées vers les catégories réelles de TheMealDB
const WORLD_CUISINES = [
  { id: '1', label: '🇮🇹 Italiano',  apiCategory: 'Pasta',   emoji: '🍝' },
  { id: '2', label: '🥢 Asiatique',  apiCategory: 'Chinese', emoji: '🥢' },
  { id: '3', label: '🇲🇦 Marocain',  apiCategory: 'Lamb',    emoji: '🫕' },
  { id: '4', label: '🇺🇸 Américain', apiCategory: 'Beef',    emoji: '🍔' },
  { id: '5', label: '🥐 Français',   apiCategory: 'Dessert', emoji: '🥐' },
  { id: '6', label: '🇲🇽 Mexicain',  apiCategory: 'Chicken', emoji: '🌮' },
];

export default function HomeScreen({ navigation }) {
  const [selectedCuisine, setSelectedCuisine] = useState(WORLD_CUISINES[0]);
  const [meals, setMeals] = useState([]);
  const [loadingMeals, setLoadingMeals] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchMeals(WORLD_CUISINES[0]);
  }, []);

  const fetchMeals = (cuisine) => {
    setSelectedCuisine(cuisine);
    setSearchQuery('');
    setSearchResults([]);
    setLoadingMeals(true);
    fetch(`${API_BASE}/filter.php?c=${cuisine.apiCategory}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoadingMeals(false);
      })
      .catch(() => setLoadingMeals(false));
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    fetch(`${API_BASE}/search.php?s=${text}`)
      .then((res) => res.json())
      .then((data) => {
        setSearchResults(data.meals || []);
        setIsSearching(false);
      })
      .catch(() => setIsSearching(false));
  };

  const displayedMeals = searchQuery.length >= 2 ? searchResults : meals;

  const renderCuisine = ({ item }) => {
    const isSelected = item.id === selectedCuisine.id;
    return (
      <TouchableOpacity
        style={[styles.cuisineItem, isSelected && styles.cuisineItemSelected]}
        onPress={() => fetchMeals(item)}
      >
        <Text style={styles.cuisineEmoji}>{item.emoji}</Text>
        <Text style={[styles.cuisineName, isSelected && styles.cuisineNameSelected]}>
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderMeal = ({ item }) => (
    <TouchableOpacity
      style={styles.mealCard}
      onPress={() => navigation.navigate('MealDetail', { mealId: item.idMeal, mealName: item.strMeal })}
      activeOpacity={0.85}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.mealImage} />
      <View style={styles.mealOverlay} />
      <Text style={styles.mealName} numberOfLines={2}>
        {item.strMeal}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>Bienvenue 👋</Text>
          <Text style={styles.title}>World <Text style={styles.titleGold}>Cuisine</Text></Text>
        </View>
        <Text style={styles.headerIcon}>🌍</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une recette..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor="#666"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => { setSearchQuery(''); setSearchResults([]); }}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Cuisines horizontales */}
      {!searchQuery && (
        <View>
          <Text style={styles.sectionTitle}>Cuisines du monde</Text>
          <FlatList
            data={WORLD_CUISINES}
            keyExtractor={(item) => item.id}
            renderItem={renderCuisine}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cuisinesList}
          />
        </View>
      )}

      {/* Titre section plats */}
      <View style={styles.mealsSectionHeader}>
        <Text style={styles.sectionTitle}>
          {searchQuery.length >= 2
            ? `Résultats pour "${searchQuery}"`
            : `${selectedCuisine.label}`}
        </Text>
        {!searchQuery && (
          <Text style={styles.mealCount}>{meals.length} recettes</Text>
        )}
      </View>

      {/* Grille de plats */}
      {(loadingMeals || isSearching) ? (
        <ActivityIndicator color="#C9A84C" style={{ marginTop: 50 }} size="large" />
      ) : displayedMeals.length === 0 ? (
        <Text style={styles.emptyText}>Aucun plat trouvé</Text>
      ) : (
        <FlatList
          data={displayedMeals}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderMeal}
          numColumns={2}
          columnWrapperStyle={styles.mealRow}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      )}
    </SafeAreaView>
  );
}

const GOLD = '#4A4A4A';
const BG = '#FFFFFF';
const CARD_BG = '#F7F7F7';
const TEXT = '#222222';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: TEXT,
  },
  titleGold: {
    color: GOLD,
  },
  headerIcon: {
    fontSize: 32,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: CARD_BG,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 46,
    fontSize: 15,
    color: TEXT,
  },
  clearBtn: {
    fontSize: 16,
    color: '#666',
    paddingLeft: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  cuisinesList: {
    paddingHorizontal: 12,
    paddingBottom: 14,
  },
  cuisineItem: {
    alignItems: 'center',
    marginHorizontal: 5,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    gap: 6,
  },
  cuisineItemSelected: {
    backgroundColor: GOLD,
    borderColor: GOLD,
  },
  cuisineEmoji: {
    fontSize: 18,
  },
  cuisineName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  cuisineNameSelected: {
    color: '#FFFFFF',
  },
  mealsSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 16,
    marginBottom: 4,
  },
  mealCount: {
    fontSize: 13,
    color: GOLD,
    fontWeight: '600',
  },
  mealRow: {
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },
  mealCard: {
    width: '48%',
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: CARD_BG,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  mealImage: {
    width: '100%',
    height: 130,
  },
  mealOverlay: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'transparent',
  },
  mealName: {
    padding: 8,
    paddingTop: 6,
    fontSize: 12,
    fontWeight: '600',
    color: TEXT,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 60,
    color: '#555',
    fontSize: 16,
  },
});
