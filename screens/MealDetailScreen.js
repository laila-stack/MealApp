import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';
const GOLD = '#4A4A4A';
const BG = '#FFFFFF';
const CARD_BG = '#F7F7F7';
const TEXT = '#222222';

export default function MealDetailScreen({ route, navigation }) {
  const { mealId } = route.params;
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/lookup.php?i=${mealId}`)
      .then((res) => res.json())
      .then((data) => {
        setMeal(data.meals[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [mealId]);

  const getIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient: ingredient.trim(), measure: measure?.trim() || '' });
      }
    }
    return ingredients;
  };

  const getSteps = (instructions) => {
    if (!instructions) return [];
    return instructions
      .split(/\r\n|\n/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  const getYouTubeThumb = (url) => {
    if (!url) return null;
    const match = url.match(/[?&]v=([^&]+)/);
    return match ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg` : null;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={GOLD} />
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Recette introuvable.</Text>
      </View>
    );
  }

  const ingredients = getIngredients(meal);
  const steps = getSteps(meal.strInstructions);
  const ytThumb = getYouTubeThumb(meal.strYoutube);

  return (
    <SafeAreaView style={styles.container}>
      {/* Bouton retour */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>‹  Retour</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Vidéo YouTube ou image */}
        {ytThumb ? (
          <TouchableOpacity onPress={() => Linking.openURL(meal.strYoutube)}>
            <View style={styles.videoContainer}>
              <Image source={{ uri: ytThumb }} style={styles.videoThumb} />
              <View style={styles.playOverlay}>
                <View style={styles.playBtn}>
                  <Text style={styles.playIcon}>▶</Text>
                </View>
              </View>
              <View style={styles.ytBadge}>
                <Text style={styles.ytBadgeText}>▶ Voir sur YouTube</Text>
              </View>
            </View>
          </TouchableOpacity>
        ) : (
          <Image source={{ uri: meal.strMealThumb }} style={styles.mealImage} />
        )}

        <View style={styles.content}>
          {/* Titre */}
          <Text style={styles.mealTitle}>{meal.strMeal}</Text>

          {/* Tags */}
          <View style={styles.tagRow}>
            {meal.strArea ? (
              <View style={styles.tag}>
                <Text style={styles.tagText}>🌍 {meal.strArea}</Text>
              </View>
            ) : null}
            {meal.strCategory ? (
              <View style={[styles.tag, styles.tagGold]}>
                <Text style={[styles.tagText, styles.tagTextGold]}>🍽️ {meal.strCategory}</Text>
              </View>
            ) : null}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Ingrédients */}
          <Text style={styles.sectionTitle}>✦ Ingrédients</Text>
          <View style={styles.ingredientsContainer}>
            {ingredients.map((item, index) => (
              <View key={index} style={[styles.ingredientRow, index === ingredients.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={styles.bullet} />
                <Text style={styles.ingredientName}>{item.ingredient}</Text>
                <Text style={styles.ingredientMeasure}>{item.measure}</Text>
              </View>
            ))}
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Instructions */}
          <Text style={styles.sectionTitle}>✦ Préparation</Text>
          {steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: BG,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
  },
  backBtn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backText: {
    fontSize: 17,
    color: GOLD,
    fontWeight: '600',
  },
  videoContainer: {
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    height: 210,
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  videoThumb: {
    width: '100%',
    height: '100%',
    opacity: 0.75,
  },
  playOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: GOLD,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    marginLeft: 4,
  },
  ytBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: GOLD,
  },
  ytBadgeText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: '600',
  },
  mealImage: {
    marginHorizontal: 16,
    width: '92%',
    height: 220,
    borderRadius: 16,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  mealTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT,
    textAlign: 'center',
    marginBottom: 14,
  },
  tagRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 18,
  },
  tag: {
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  tagGold: {
    backgroundColor: 'rgba(201,168,76,0.15)',
    borderColor: GOLD,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  tagTextGold: {
    color: GOLD,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: GOLD,
    marginBottom: 14,
    letterSpacing: 0.5,
  },
  ingredientsContainer: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EAEAEA',
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
    marginRight: 12,
  },
  ingredientName: {
    flex: 1,
    fontSize: 14,
    color: TEXT,
    fontWeight: '500',
  },
  ingredientMeasure: {
    fontSize: 13,
    color: '#666',
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 18,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: GOLD,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 1,
    flexShrink: 0,
  },
  stepNumberText: {
    color: '#111',
    fontSize: 13,
    fontWeight: '800',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
});
