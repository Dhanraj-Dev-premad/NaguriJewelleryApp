import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';

import MaterialIcons from '@react-native-vector-icons/material-icons';
import {HOME_ASSETS} from '../../assets/image/HomeImages/assets';
import { SafeAreaView } from 'react-native-safe-area-context';

const {width} = Dimensions.get('window');

const GOLD = '#C88A0B';
const DARK_GOLD = '#B87500';
const CREAM = '#F9F5EC';
const BLACK = '#060606';



const categoriesData = [
  {id: '1', name: 'Earrings', image: HOME_ASSETS.categories.earrings},
  {id: '2', name: 'Necklace', image: HOME_ASSETS.categories.necklace},
  {id: '3', name: 'Bracelet', image: HOME_ASSETS.categories.bracelet},
  {id: '4', name: 'Ring', image: HOME_ASSETS.categories.ring},
];



const collectionsData = [
  {
    id: '1',
    title: 'New Arrival\nProducts',
    image: HOME_ASSETS.collections.newArrival,
    bgGradient: '#141416',
  },
  {
    id: '2',
    title: 'Best Selling\nProducts',
    image: HOME_ASSETS.collections.bestSelling,
    bgGradient: '#211012',
  },
  {
    id: '3',
    title: "Men's\nAccessories",
    image: HOME_ASSETS.collections.mensAccessories,
    bgGradient: '#0D1429',
  },
  {
    id: '4',
    title: "Women's\nAccessories",
    image: HOME_ASSETS.collections.womensAccessories,
    bgGradient: '#0E1F2A',
  },
];



const trendyProductsData = [
  {
    id: '1',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.earrings1,
  },
  {
    id: '2',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.necklace1,
  },
  {
    id: '3',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.bracelet1,
  },
  {
    id: '4',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.ring1,
  },
];


const kidsProductsData = [
  {
    id: '1',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.kids1,
  },
  {
    id: '2',
    name: '5 Gram Gold Earrings',
    price: '₹54,056.39',
    oldPrice: '₹58,056.39',
    discount: '20% off',
    rating: '★★★★★',
    image: HOME_ASSETS.products.kids2,
  },
];



const HomeScreen = ({navigation}: any) => {
  const [selectedGender, setSelectedGender] = useState<'Men' | 'Women'>(
    'Women',
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const bannerListRef = useRef<FlatList>(null);

  // Separate refs and indexes for the two lower promo carousels.
  const promoBanner1Ref = useRef<FlatList>(null);
  const promoBanner2Ref = useRef<FlatList>(null);
  const [activePromo1, setActivePromo1] = useState(0);
  const [activePromo2, setActivePromo2] = useState(0);

  // Both lower banners can swipe between these available promo images.
  const promoBanners1 = [
    {id: '1', image: HOME_ASSETS.traditionalBanner1 || HOME_ASSETS.logo},
    {id: '2', image: HOME_ASSETS.traditionalBanner2 || HOME_ASSETS.logo},
     {id: '3', image: HOME_ASSETS.traditionalBanner1 || HOME_ASSETS.logo},
    {id: '4', image: HOME_ASSETS.traditionalBanner2 || HOME_ASSETS.logo},
  ];
  const promoBanners2 = [
    {id: '1', image: HOME_ASSETS.traditionalBanner2 || HOME_ASSETS.logo},
    {id: '2', image: HOME_ASSETS.traditionalBanner1 || HOME_ASSETS.logo},
    {id: '3', image: HOME_ASSETS.traditionalBanner2 || HOME_ASSETS.logo},
    {id: '4', image: HOME_ASSETS.traditionalBanner1 || HOME_ASSETS.logo},
  ];

  const heroBanners = HOME_ASSETS.mainBanners || [
    {
      id: '1',
      title: 'Gold Jewellery For Women & Men',
      image: null,
    },
    {
      id: '2',
      title: 'Exclusive Diamond & Bridal Collections',
      image: null,
    },
    {
      id: '3',
      title: 'Handcrafted Royal Antique Ornaments',
      image: null,
    },
    {
      id: '4',
      title: 'Special Festival Offers & Discounts',
      image: null,
    },
  ];


  const onBannerScroll = (event: any) => {
    const slideIndex = Math.round(
      event.nativeEvent.contentOffset.x / width,
    );

    if (
      slideIndex !== activeSlide &&
      slideIndex >= 0 &&
      slideIndex < heroBanners.length
    ) {
      setActiveSlide(slideIndex);
    }
  };



  const toggleWishlist = (id: string) => {
    setWishlist(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id],
    );
  };

  return (
    <SafeAreaView style={styles.saf}>

   
    
    <View style={styles.container}>
      <StatusBar backgroundColor="#080808" barStyle="light-content" />

     

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={HOME_ASSETS.logo}
            style={styles.headerLogo}
            resizeMode="contain"
          />

          <Text style={styles.headerTitle}>Nagauri Sringar</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
            <MaterialIcons
              name="notifications-none"
              size={24}
              color="#FFFFFF"
            />
            <View style={styles.notificationDot} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
            <MaterialIcons
              name="shopping-bag"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.headerGoldDivider} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.scrollContainer}>

    

        <View style={styles.heroBannerContainer}>
          <FlatList
            ref={bannerListRef}
            data={heroBanners}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            keyExtractor={item => item.id}
            onMomentumScrollEnd={onBannerScroll}
            renderItem={({item}) => (
              <View style={[styles.heroSlideWrapper, {width}]}>
                {item.image ? (
                  <Image
                    source={item.image}
                    style={styles.heroBannerImage}
                    resizeMode="cover"
                  />
                ) : (
                  <ImageBackground
                    source={HOME_ASSETS.logo}
                    style={styles.heroBannerImage}
                    imageStyle={{opacity: 0.12}}
                    resizeMode="cover"
                  />
                )}

                <View style={styles.heroImageDimOverlay} />
              </View>
            )}
          />

          {/* Fixed Heading */}

          <View
            style={styles.heroHeaderOverlay}
            pointerEvents="none">
            <Text style={styles.heroBannerTitle}>
              Gold Jewellery For Women & Men
            </Text>
          </View>

          {/* Bottom Dots and Button */}

          <View
            style={styles.heroBottomRow}
            pointerEvents="box-none">

            <View style={styles.heroDotsContainer}>
              {heroBanners.map((_, id) => (
                <TouchableOpacity
                  key={id}
                  onPress={() => {
                    bannerListRef.current?.scrollToIndex({
                      index: id,
                      animated: true,
                    });
                    setActiveSlide(id);
                  }}
                  activeOpacity={0.7}>
                  <View
                    style={[
                      styles.heroDot,
                      activeSlide === id && styles.heroActiveDot,
                    ]}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.heroShopNowButton}
              activeOpacity={0.8}
              onPress={() => console.log('Shop Now pressed')}>
              <Text style={styles.heroShopNowText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>

      

        <View style={styles.categorySection}>
          <View style={styles.categoryHeader}>
            <Text style={styles.categoryTitle}>Category</Text>

            <View style={styles.genderToggleContainer}>
              <TouchableOpacity
                onPress={() => setSelectedGender('Men')}
                style={[
                  styles.genderPill,
                  selectedGender === 'Men' && styles.genderPillActive,
                ]}>
                <Text
                  style={[
                    styles.genderPillText,
                    selectedGender === 'Men' &&
                      styles.genderPillTextActive,
                  ]}>
                  Men
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedGender('Women')}
                style={[
                  styles.genderPill,
                  selectedGender === 'Women' && styles.genderPillActive,
                ]}>
                <Text
                  style={[
                    styles.genderPillText,
                    selectedGender === 'Women' &&
                      styles.genderPillTextActive,
                  ]}>
                  Women
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.categoryGrid}>
            {categoriesData.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={styles.categoryCard}
                activeOpacity={0.8}>
                <View style={styles.categoryArchFrame}>
                  {cat.image ? (
                    <Image
                      source={cat.image}
                      style={styles.categoryImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.placeholderArch}>
                      <MaterialIcons
                        name="auto-awesome"
                        size={24}
                        color={GOLD}
                      />
                    </View>
                  )}
                </View>

                <Text style={styles.categoryLabel}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

       

        <View style={styles.collectionGridSection}>
          {collectionsData.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.collectionCard,
                {backgroundColor: item.bgGradient},
              ]}
              activeOpacity={0.85}>

              <ImageBackground
                source={item.image}
                style={styles.collectionBackground}
                imageStyle={styles.collectionImage}
                resizeMode="cover">

                {/* Dark Overlay */}

                <View
                  style={styles.collectionOverlay}
                  pointerEvents="none"
                />

                {/* Heading and Button */}

                <View style={styles.collectionContent}>
                  <Text style={styles.collectionTitle}>
                    {item.title}
                  </Text>

                  <TouchableOpacity
                    style={styles.collectionViewButton}
                    activeOpacity={0.8}
                    onPress={() => console.log(`${item.title} pressed`)}>
                    <Text style={styles.collectionViewText}>
                      View
                    </Text>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>

  

        {/* PROMO BANNER 1 - SWIPEABLE CAROUSEL */}
        <View style={styles.promoBannerContainer}>
          <FlatList
            ref={promoBanner1Ref}
            data={promoBanners1}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            keyExtractor={item => item.id}
            onMomentumScrollEnd={event => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width,
              );
              setActivePromo1(index);
            }}
            renderItem={({item}) => (
              <ImageBackground
                source={item.image}
                style={[styles.promoBanner, {width}]}
                imageStyle={{
                  opacity:
                    item.image === HOME_ASSETS.logo ? 0.12 : 1,
                }}
                resizeMode="cover">
                <View style={styles.promoBannerOverlay}>
                  <View>
                    <Text style={styles.promoBannerTag}>TRADITIONAL</Text>
                    <Text style={styles.promoBannerSubTag}>
                      JEWELLERY DESIGN
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.promoShopNowButton}
                    activeOpacity={0.8}>
                    <Text style={styles.promoShopNowText}>Shop Now</Text>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            )}
          />

          <View style={styles.promoDotsContainer}>
            {promoBanners1.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => {
                  promoBanner1Ref.current?.scrollToIndex({
                    index,
                    animated: true,
                  });
                  setActivePromo1(index);
                }}>
                <View
                  style={[
                    styles.promoDot,
                    activePromo1 === index && styles.promoActiveDot,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

  

        <View style={styles.productSection}>
          <View style={styles.productSectionHeader}>
            <Text style={styles.productSectionTitle}>
              Trendy Jewellery
            </Text>

            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.productViewAllText}>
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productGrid}>
            {trendyProductsData.map(item => {
              const isFav = wishlist.includes(`trendy-${item.id}`);

              return (
                <View key={item.id} style={styles.productCard}>
                  <View style={styles.productImageWrapper}>
                    {item.image ? (
                      <Image
                        source={item.image}
                        style={styles.productImg}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={styles.productPlaceholder}>
                        <MaterialIcons
                          name="diamond"
                          size={32}
                          color={GOLD}
                        />
                      </View>
                    )}

                    <TouchableOpacity
                      style={styles.wishlistIconBadge}
                      activeOpacity={0.7}
                      onPress={() =>
                        toggleWishlist(`trendy-${item.id}`)
                      }>
                      <MaterialIcons
                        name={
                          isFav ? 'favorite' : 'favorite-border'
                        }
                        size={16}
                        color={isFav ? '#E53935' : '#777777'}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.productInfo}>
                    <Text
                      style={styles.productTitle}
                      numberOfLines={1}>
                      {item.name}
                    </Text>

                    <View style={styles.priceRow}>
                      <Text style={styles.productPrice}>
                        {item.price}
                      </Text>

                      <Text style={styles.productOldPrice}>
                        {item.oldPrice}
                      </Text>
                    </View>

                    <View style={styles.metaRow}>
                      <Text style={styles.ratingStars}>
                        {item.rating}
                      </Text>

                      <Text style={styles.discountBadge}>
                        {item.discount}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        

        {/* PROMO BANNER 2 - SWIPEABLE CAROUSEL */}
        <View style={styles.promoBannerContainer}>
          <FlatList
            ref={promoBanner2Ref}
            data={promoBanners2}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            keyExtractor={item => item.id}
            onMomentumScrollEnd={event => {
              const index = Math.round(
                event.nativeEvent.contentOffset.x / width,
              );
              setActivePromo2(index);
            }}
            renderItem={({item}) => (
              <ImageBackground
                source={item.image}
                style={[styles.promoBanner, {width}]}
                imageStyle={{
                  opacity:
                    item.image === HOME_ASSETS.logo ? 0.12 : 1,
                }}
                resizeMode="cover">
                <View style={styles.promoBannerOverlay}>
                  <View>
                    <Text style={styles.promoBannerTag}>TRADITIONAL</Text>
                    <Text style={styles.promoBannerSubTag}>
                      JEWELLERY DESIGN
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.promoShopNowButton}
                    activeOpacity={0.8}>
                    <Text style={styles.promoShopNowText}>Shop Now</Text>
                  </TouchableOpacity>
                </View>
              </ImageBackground>
            )}
          />

          <View style={styles.promoDotsContainer}>
            {promoBanners2.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => {
                  promoBanner2Ref.current?.scrollToIndex({
                    index,
                    animated: true,
                  });
                  setActivePromo2(index);
                }}>
                <View
                  style={[
                    styles.promoDot,
                    activePromo2 === index && styles.promoActiveDot,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        

        <View style={styles.productSection}>
          <View style={styles.productSectionHeader}>
            <Text style={styles.productSectionTitle}>
              For Kids
            </Text>

            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.productViewAllText}>
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.productGrid}>
            {kidsProductsData.map(item => {
              const isFav = wishlist.includes(`kids-${item.id}`);

              return (
                <View key={item.id} style={styles.productCard}>
                  <View style={styles.productImageWrapper}>
                    {item.image ? (
                      <Image
                        source={item.image}
                        style={styles.productImg}
                        resizeMode="cover"
                      />
                    ) : (
                      <View style={styles.productPlaceholder}>
                        <MaterialIcons
                          name="child-care"
                          size={32}
                          color={GOLD}
                        />
                      </View>
                    )}

                    <TouchableOpacity
                      style={styles.wishlistIconBadge}
                      activeOpacity={0.7}
                      onPress={() => toggleWishlist(`kids-${item.id}`)}>
                      <MaterialIcons
                        name={
                          isFav ? 'favorite' : 'favorite-border'
                        }
                        size={16}
                        color={isFav ? '#E53935' : '#777777'}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.productInfo}>
                    <Text
                      style={styles.productTitle}
                      numberOfLines={1}>
                      {item.name}
                    </Text>

                    <View style={styles.priceRow}>
                      <Text style={styles.productPrice}>
                        {item.price}
                      </Text>

                      <Text style={styles.productOldPrice}>
                        {item.oldPrice}
                      </Text>
                    </View>

                    <View style={styles.metaRow}>
                      <Text style={styles.ratingStars}>
                        {item.rating}
                      </Text>

                      <Text style={styles.discountBadge}>
                        {item.discount}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={{height: 25}} />
      </ScrollView>
    </View>
     </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  saf:{
  
     flex:1,
     backgroundColor:'black'

  },
  container: {
   
    flex: 1,
    backgroundColor: CREAM,
  },

  scrollContainer: {
    paddingBottom: 20,
  },

  // HEADER

  header: {
    height: 65,
    backgroundColor: BLACK,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerLogo: {
    width: 55,
    height: 55,
    marginRight: 10,
  },

  headerTitle: {
    color: GOLD,
    fontSize: 35,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  iconButton: {
    padding: 4,
    position: 'relative',
  },

  notificationDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: GOLD,
  },

  headerGoldDivider: {
    height: 1.5,
    backgroundColor: GOLD,
    opacity: 0.7,
  },

  // HERO BANNER

  heroBannerContainer: {
    width: '100%',
    height: 250,
    backgroundColor: BLACK,
    position: 'relative',
    overflow: 'hidden',
  },

  heroSlideWrapper: {
    width: width,
    height: 250,
    position: 'relative',
  },

  heroBannerImage: {
    width: '100%',
    height: '100%',
  },

  heroImageDimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },

  heroHeaderOverlay: {
    position: 'absolute',
    top: 14,
    left: 18,
    right: 18,
    zIndex: 99,
    elevation: 10,
  },

  heroBannerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.2,
    textShadowColor: 'rgba(0,0,0,0.85)',
    textShadowOffset: {width: 0, height: 1.5},
    textShadowRadius: 4,
  },

  heroBottomRow: {
    position: 'absolute',
    bottom: 14,
    left: 18,
    right: 18,
    zIndex: 99,
    elevation: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heroDotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  heroDot: {
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#888888',
  },

  heroActiveDot: {
    width: 20,
    backgroundColor: GOLD,
  },

  heroShopNowButton: {
    backgroundColor: DARK_GOLD,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 7,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },

  heroShopNowText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  // CATEGORIES

  categorySection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: CREAM,
  },

  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  categoryTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: DARK_GOLD,
  },

  genderToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  genderPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 14,
  },

  genderPillActive: {
    backgroundColor: DARK_GOLD,
  },

  genderPillText: {
    fontSize: 16,
    color: DARK_GOLD,
    fontWeight: '500',
  },

  genderPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  categoryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  categoryCard: {
    width: (width - 56) / 4,
    alignItems: 'center',
  },

  categoryArchFrame: {
    width: '100%',
    height: 95,
    borderTopLeftRadius: 45,
    borderTopRightRadius: 45,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    borderWidth: 1.5,
    borderColor: GOLD,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },

  categoryImage: {
    width: '100%',
    height: '100%',
  },

  placeholderArch: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
  },

  categoryLabel: {
    marginTop: 8,
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },

  // COLLECTION 2x2 GRID

  collectionGridSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 10,
    rowGap: 12,
  },

  collectionCard: {
    width: (width - 44) / 2,
    height: 145,
    borderRadius: 10,
    overflow: 'hidden',
  },

  collectionBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },

  collectionImage: {
    borderRadius: 10,
  },

  collectionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  collectionContent: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
    zIndex: 2,
    elevation: 2,
  },

  collectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    fontStyle: 'italic',
    lineHeight: 18,
    textShadowColor: '#000000',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 4,
  },

  collectionViewButton: {
    alignSelf: 'flex-start',
    backgroundColor: DARK_GOLD,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 10,
  },

  collectionViewText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },

  // PROMO BANNERS

  promoBannerContainer: {
    width: '100%',
    height: 240,
    backgroundColor: '#0F1A12',
    marginTop: 22,
    marginBottom: 8,
    position: 'relative',
    overflow: 'hidden',
  },

  promoBanner: {
    width: width,
    height: '100%',
    justifyContent: 'flex-end',
  },

  promoDotsContainer: {
    position: 'absolute',
    bottom: 13,
    right: 18,
    zIndex: 10,
    elevation: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  promoDot: {
    width: 14,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#888888',
  },

  promoActiveDot: {
    width: 20,
    backgroundColor: GOLD,
  },

  promoBannerOverlay: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  promoBannerTag: {
    color: '#C88A0B',
    fontSize: 14,
    letterSpacing: 2,
    fontWeight: '800',
  },

  promoBannerSubTag: {
    color: '#CCCCCC',
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: '600',
  },

  promoShopNowButton: {
    alignSelf: 'flex-start',
    backgroundColor: DARK_GOLD,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },

  promoShopNowText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  // PRODUCT SECTIONS

  productSection: {
    paddingHorizontal: 16,
    marginTop: 16,
  },

  productSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  productSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: DARK_GOLD,
  },

  productViewAllText: {
    fontSize: 12,
    color: DARK_GOLD,
    fontWeight: '600',
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },

  productCard: {
    width: (width - 44) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1.5},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  productImageWrapper: {
    width: '100%',
    height: 130,
    backgroundColor: '#F5F5F5',
    position: 'relative',
  },

  productImg: {
    width: '100%',
    height: '100%',
  },

  productPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },

  wishlistIconBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },

  productInfo: {
    padding: 8,
  },

  productTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 4,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },

  productPrice: {
    fontSize: 10,
    fontWeight: '700',
    color: DARK_GOLD,
  },

  productOldPrice: {
    fontSize: 9,
    color: '#999999',
    textDecorationLine: 'line-through',
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  ratingStars: {
    fontSize: 9,
    color: GOLD,
    letterSpacing: -0.5,
  },

  discountBadge: {
    fontSize: 8,
    color: '#777777',
    fontWeight: '600',
  },
});


















































// import React, {useState, useRef} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   ImageBackground,
//   ScrollView,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   StatusBar,
//   Dimensions,
// } from 'react-native';

// import MaterialIcons from '@react-native-vector-icons/material-icons';
// import {HOME_ASSETS} from '../../assets/image/HomeImages/assets';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const {width} = Dimensions.get('window');

// const GOLD = '#C88A0B';
// const DARK_GOLD = '#B87500';
// const CREAM = '#F9F5EC';
// const BLACK = '#060606';



// const categoriesData = [
//   {id: '1', name: 'Earrings', image: HOME_ASSETS.categories.earrings},
//   {id: '2', name: 'Necklace', image: HOME_ASSETS.categories.necklace},
//   {id: '3', name: 'Bracelet', image: HOME_ASSETS.categories.bracelet},
//   {id: '4', name: 'Ring', image: HOME_ASSETS.categories.ring},
// ];



// const collectionsData = [
//   {
//     id: '1',
//     title: 'New Arrival\nProducts',
//     image: HOME_ASSETS.collections.newArrival,
//     bgGradient: '#141416',
//   },
//   {
//     id: '2',
//     title: 'Best Selling\nProducts',
//     image: HOME_ASSETS.collections.bestSelling,
//     bgGradient: '#211012',
//   },
//   {
//     id: '3',
//     title: "Men's\nAccessories",
//     image: HOME_ASSETS.collections.mensAccessories,
//     bgGradient: '#0D1429',
//   },
//   {
//     id: '4',
//     title: "Women's\nAccessories",
//     image: HOME_ASSETS.collections.womensAccessories,
//     bgGradient: '#0E1F2A',
//   },
// ];



// const trendyProductsData = [
//   {
//     id: '1',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.earrings1,
//   },
//   {
//     id: '2',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.necklace1,
//   },
//   {
//     id: '3',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.bracelet1,
//   },
//   {
//     id: '4',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.ring1,
//   },
// ];


// const kidsProductsData = [
//   {
//     id: '1',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.kids1,
//   },
//   {
//     id: '2',
//     name: '5 Gram Gold Earrings',
//     price: '₹54,056.39',
//     oldPrice: '₹58,056.39',
//     discount: '20% off',
//     rating: '★★★★★',
//     image: HOME_ASSETS.products.kids2,
//   },
// ];



// const HomeScreen = ({navigation}: any) => {
//   const [selectedGender, setSelectedGender] = useState<'Men' | 'Women'>(
//     'Women',
//   );

//   const [activeSlide, setActiveSlide] = useState(0);
//   const [wishlist, setWishlist] = useState<string[]>([]);

//   const bannerListRef = useRef<FlatList>(null);

//   const heroBanners = HOME_ASSETS.mainBanners || [
//     {
//       id: '1',
//       title: 'Gold Jewellery For Women & Men',
//       image: null,
//     },
//     {
//       id: '2',
//       title: 'Exclusive Diamond & Bridal Collections',
//       image: null,
//     },
//     {
//       id: '3',
//       title: 'Handcrafted Royal Antique Ornaments',
//       image: null,
//     },
//     {
//       id: '4',
//       title: 'Special Festival Offers & Discounts',
//       image: null,
//     },
//   ];


//   const onBannerScroll = (event: any) => {
//     const slideIndex = Math.round(
//       event.nativeEvent.contentOffset.x / width,
//     );

//     if (
//       slideIndex !== activeSlide &&
//       slideIndex >= 0 &&
//       slideIndex < heroBanners.length
//     ) {
//       setActiveSlide(slideIndex);
//     }
//   };



//   const toggleWishlist = (id: string) => {
//     setWishlist(prev =>
//       prev.includes(id)
//         ? prev.filter(item => item !== id)
//         : [...prev, id],
//     );
//   };

//   return (
//     <SafeAreaView style={styles.saf}>

   
    
//     <View style={styles.container}>
//       <StatusBar backgroundColor="#080808" barStyle="light-content" />

     

//       <View style={styles.header}>
//         <View style={styles.headerLeft}>
//           <Image
//             source={HOME_ASSETS.logo}
//             style={styles.headerLogo}
//             resizeMode="contain"
//           />

//           <Text style={styles.headerTitle}>Nagauri Sringar</Text>
//         </View>

//         <View style={styles.headerActions}>
//           <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
//             <MaterialIcons
//               name="notifications-none"
//               size={24}
//               color="#FFFFFF"
//             />
//             <View style={styles.notificationDot} />
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
//             <MaterialIcons
//               name="shopping-bag"
//               size={23}
//               color="#FFFFFF"
//             />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View style={styles.headerGoldDivider} />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         bounces={false}
//         contentContainerStyle={styles.scrollContainer}>

    

//         <View style={styles.heroBannerContainer}>
//           <FlatList
//             ref={bannerListRef}
//             data={heroBanners}
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             bounces={false}
//             keyExtractor={item => item.id}
//             onMomentumScrollEnd={onBannerScroll}
//             renderItem={({item}) => (
//               <View style={[styles.heroSlideWrapper, {width}]}>
//                 {item.image ? (
//                   <Image
//                     source={item.image}
//                     style={styles.heroBannerImage}
//                     resizeMode="cover"
//                   />
//                 ) : (
//                   <ImageBackground
//                     source={HOME_ASSETS.logo}
//                     style={styles.heroBannerImage}
//                     imageStyle={{opacity: 0.12}}
//                     resizeMode="cover"
//                   />
//                 )}

//                 <View style={styles.heroImageDimOverlay} />
//               </View>
//             )}
//           />

//           {/* Fixed Heading */}

//           <View
//             style={styles.heroHeaderOverlay}
//             pointerEvents="none">
//             <Text style={styles.heroBannerTitle}>
//               Gold Jewellery For Women & Men
//             </Text>
//           </View>

//           {/* Bottom Dots and Button */}

//           <View
//             style={styles.heroBottomRow}
//             pointerEvents="box-none">

//             <View style={styles.heroDotsContainer}>
//               {heroBanners.map((_, id) => (
//                 <TouchableOpacity
//                   key={id}
//                   onPress={() => {
//                     bannerListRef.current?.scrollToIndex({
//                       index: id,
//                       animated: true,
//                     });
//                     setActiveSlide(id);
//                   }}
//                   activeOpacity={0.7}>
//                   <View
//                     style={[
//                       styles.heroDot,
//                       activeSlide === id && styles.heroActiveDot,
//                     ]}
//                   />
//                 </TouchableOpacity>
//               ))}
//             </View>

//             <TouchableOpacity
//               style={styles.heroShopNowButton}
//               activeOpacity={0.8}
//               onPress={() => console.log('Shop Now pressed')}>
//               <Text style={styles.heroShopNowText}>Shop Now</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

      

//         <View style={styles.categorySection}>
//           <View style={styles.categoryHeader}>
//             <Text style={styles.categoryTitle}>Category</Text>

//             <View style={styles.genderToggleContainer}>
//               <TouchableOpacity
//                 onPress={() => setSelectedGender('Men')}
//                 style={[
//                   styles.genderPill,
//                   selectedGender === 'Men' && styles.genderPillActive,
//                 ]}>
//                 <Text
//                   style={[
//                     styles.genderPillText,
//                     selectedGender === 'Men' &&
//                       styles.genderPillTextActive,
//                   ]}>
//                   Men
//                 </Text>
//               </TouchableOpacity>

//               <TouchableOpacity
//                 onPress={() => setSelectedGender('Women')}
//                 style={[
//                   styles.genderPill,
//                   selectedGender === 'Women' && styles.genderPillActive,
//                 ]}>
//                 <Text
//                   style={[
//                     styles.genderPillText,
//                     selectedGender === 'Women' &&
//                       styles.genderPillTextActive,
//                   ]}>
//                   Women
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <View style={styles.categoryGrid}>
//             {categoriesData.map(cat => (
//               <TouchableOpacity
//                 key={cat.id}
//                 style={styles.categoryCard}
//                 activeOpacity={0.8}>
//                 <View style={styles.categoryArchFrame}>
//                   {cat.image ? (
//                     <Image
//                       source={cat.image}
//                       style={styles.categoryImage}
//                       resizeMode="cover"
//                     />
//                   ) : (
//                     <View style={styles.placeholderArch}>
//                       <MaterialIcons
//                         name="auto-awesome"
//                         size={24}
//                         color={GOLD}
//                       />
//                     </View>
//                   )}
//                 </View>

//                 <Text style={styles.categoryLabel}>{cat.name}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>

       

//         <View style={styles.collectionGridSection}>
//           {collectionsData.map(item => (
//             <TouchableOpacity
//               key={item.id}
//               style={[
//                 styles.collectionCard,
//                 {backgroundColor: item.bgGradient},
//               ]}
//               activeOpacity={0.85}>

//               <ImageBackground
//                 source={item.image}
//                 style={styles.collectionBackground}
//                 imageStyle={styles.collectionImage}
//                 resizeMode="cover">

//                 {/* Dark Overlay */}

//                 <View
//                   style={styles.collectionOverlay}
//                   pointerEvents="none"
//                 />

//                 {/* Heading and Button */}

//                 <View style={styles.collectionContent}>
//                   <Text style={styles.collectionTitle}>
//                     {item.title}
//                   </Text>

//                   <TouchableOpacity
//                     style={styles.collectionViewButton}
//                     activeOpacity={0.8}
//                     onPress={() => console.log(`${item.title} pressed`)}>
//                     <Text style={styles.collectionViewText}>
//                       View
//                     </Text>
//                   </TouchableOpacity>
//                 </View>
//               </ImageBackground>
//             </TouchableOpacity>
//           ))}
//         </View>

  

//         <View style={styles.promoBannerContainer}>
//           <ImageBackground
//             source={
//               HOME_ASSETS.traditionalBanner1 || HOME_ASSETS.logo
//             }
//             style={styles.promoBanner}
//             imageStyle={{
//               opacity: HOME_ASSETS.traditionalBanner1 ? 1 : 0.12,
//             }}
//             resizeMode="cover">

//             <View style={styles.promoBannerOverlay}>
//               <View>
//                 <Text style={styles.promoBannerTag}>
//                   TRADITIONAL
//                 </Text>

//                 <Text style={styles.promoBannerSubTag}>
//                   JEWELLERY DESIGN
//                 </Text>
//               </View>

//               <TouchableOpacity
//                 style={styles.promoShopNowButton}
//                 activeOpacity={0.8}>
//                 <Text style={styles.promoShopNowText}>
//                   Shop Now
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ImageBackground>
//         </View>

  

//         <View style={styles.productSection}>
//           <View style={styles.productSectionHeader}>
//             <Text style={styles.productSectionTitle}>
//               Trendy Jewellery
//             </Text>

//             <TouchableOpacity activeOpacity={0.7}>
//               <Text style={styles.productViewAllText}>
//                 View All
//               </Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.productGrid}>
//             {trendyProductsData.map(item => {
//               const isFav = wishlist.includes(`trendy-${item.id}`);

//               return (
//                 <View key={item.id} style={styles.productCard}>
//                   <View style={styles.productImageWrapper}>
//                     {item.image ? (
//                       <Image
//                         source={item.image}
//                         style={styles.productImg}
//                         resizeMode="cover"
//                       />
//                     ) : (
//                       <View style={styles.productPlaceholder}>
//                         <MaterialIcons
//                           name="diamond"
//                           size={32}
//                           color={GOLD}
//                         />
//                       </View>
//                     )}

//                     <TouchableOpacity
//                       style={styles.wishlistIconBadge}
//                       activeOpacity={0.7}
//                       onPress={() =>
//                         toggleWishlist(`trendy-${item.id}`)
//                       }>
//                       <MaterialIcons
//                         name={
//                           isFav ? 'favorite' : 'favorite-border'
//                         }
//                         size={16}
//                         color={isFav ? '#E53935' : '#777777'}
//                       />
//                     </TouchableOpacity>
//                   </View>

//                   <View style={styles.productInfo}>
//                     <Text
//                       style={styles.productTitle}
//                       numberOfLines={1}>
//                       {item.name}
//                     </Text>

//                     <View style={styles.priceRow}>
//                       <Text style={styles.productPrice}>
//                         {item.price}
//                       </Text>

//                       <Text style={styles.productOldPrice}>
//                         {item.oldPrice}
//                       </Text>
//                     </View>

//                     <View style={styles.metaRow}>
//                       <Text style={styles.ratingStars}>
//                         {item.rating}
//                       </Text>

//                       <Text style={styles.discountBadge}>
//                         {item.discount}
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//               );
//             })}
//           </View>
//         </View>

        

//         <View style={styles.promoBannerContainer}>
//           <ImageBackground
//             source={
//               HOME_ASSETS.traditionalBanner2 || HOME_ASSETS.logo
//             }
//             style={styles.promoBanner}
//             imageStyle={{
//               opacity: HOME_ASSETS.traditionalBanner2 ? 1 : 0.12,
//             }}
//             resizeMode="cover">

//             <View style={styles.promoBannerOverlay}>
//               <View>
//                 <Text style={styles.promoBannerTag}>
//                   TRADITIONAL
//                 </Text>

//                 <Text style={styles.promoBannerSubTag}>
//                   JEWELLERY DESIGN
//                 </Text>
//               </View>

//               <TouchableOpacity
//                 style={styles.promoShopNowButton}
//                 activeOpacity={0.8}>
//                 <Text style={styles.promoShopNowText}>
//                   Shop Now
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </ImageBackground>
//         </View>

        

//         <View style={styles.productSection}>
//           <View style={styles.productSectionHeader}>
//             <Text style={styles.productSectionTitle}>
//               For Kids
//             </Text>

//             <TouchableOpacity activeOpacity={0.7}>
//               <Text style={styles.productViewAllText}>
//                 View All
//               </Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.productGrid}>
//             {kidsProductsData.map(item => {
//               const isFav = wishlist.includes(`kids-${item.id}`);

//               return (
//                 <View key={item.id} style={styles.productCard}>
//                   <View style={styles.productImageWrapper}>
//                     {item.image ? (
//                       <Image
//                         source={item.image}
//                         style={styles.productImg}
//                         resizeMode="cover"
//                       />
//                     ) : (
//                       <View style={styles.productPlaceholder}>
//                         <MaterialIcons
//                           name="child-care"
//                           size={32}
//                           color={GOLD}
//                         />
//                       </View>
//                     )}

//                     <TouchableOpacity
//                       style={styles.wishlistIconBadge}
//                       activeOpacity={0.7}
//                       onPress={() => toggleWishlist(`kids-${item.id}`)}>
//                       <MaterialIcons
//                         name={
//                           isFav ? 'favorite' : 'favorite-border'
//                         }
//                         size={16}
//                         color={isFav ? '#E53935' : '#777777'}
//                       />
//                     </TouchableOpacity>
//                   </View>

//                   <View style={styles.productInfo}>
//                     <Text
//                       style={styles.productTitle}
//                       numberOfLines={1}>
//                       {item.name}
//                     </Text>

//                     <View style={styles.priceRow}>
//                       <Text style={styles.productPrice}>
//                         {item.price}
//                       </Text>

//                       <Text style={styles.productOldPrice}>
//                         {item.oldPrice}
//                       </Text>
//                     </View>

//                     <View style={styles.metaRow}>
//                       <Text style={styles.ratingStars}>
//                         {item.rating}
//                       </Text>

//                       <Text style={styles.discountBadge}>
//                         {item.discount}
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//               );
//             })}
//           </View>
//         </View>

//         <View style={{height: 25}} />
//       </ScrollView>
//     </View>
//      </SafeAreaView>
//   );
// };

// export default HomeScreen;

// 2

// const styles = StyleSheet.create({
//   saf:{
  
//      flex:1,
//      backgroundColor:'black'

//   },
//   container: {
   
//     flex: 1,
//     backgroundColor: CREAM,
//   },

//   scrollContainer: {
//     paddingBottom: 20,
//   },

//   // HEADER

//   header: {
//     height: 65,
//     backgroundColor: BLACK,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//   },

//   headerLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   headerLogo: {
//     width: 55,
//     height: 55,
//     marginRight: 10,
//   },

//   headerTitle: {
//     color: GOLD,
//     fontSize: 35,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },

//   headerActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },

//   iconButton: {
//     padding: 4,
//     position: 'relative',
//   },

//   notificationDot: {
//     position: 'absolute',
//     top: 5,
//     right: 5,
//     width: 7,
//     height: 7,
//     borderRadius: 4,
//     backgroundColor: GOLD,
//   },

//   headerGoldDivider: {
//     height: 1.5,
//     backgroundColor: GOLD,
//     opacity: 0.7,
//   },

//   // HERO BANNER

//   heroBannerContainer: {
//     width: '100%',
//     height: 250,
//     backgroundColor: BLACK,
//     position: 'relative',
//     overflow: 'hidden',
//   },

//   heroSlideWrapper: {
//     width: width,
//     height: 250,
//     position: 'relative',
//   },

//   heroBannerImage: {
//     width: '100%',
//     height: '100%',
//   },

//   heroImageDimOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0, 0, 0, 0.35)',
//   },

//   heroHeaderOverlay: {
//     position: 'absolute',
//     top: 14,
//     left: 18,
//     right: 18,
//     zIndex: 99,
//     elevation: 10,
//   },

//   heroBannerTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: '700',
//     letterSpacing: 0.2,
//     textShadowColor: 'rgba(0,0,0,0.85)',
//     textShadowOffset: {width: 0, height: 1.5},
//     textShadowRadius: 4,
//   },

//   heroBottomRow: {
//     position: 'absolute',
//     bottom: 14,
//     left: 18,
//     right: 18,
//     zIndex: 99,
//     elevation: 10,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },

//   heroDotsContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//   },

//   heroDot: {
//     width: 14,
//     height: 3,
//     borderRadius: 2,
//     backgroundColor: '#888888',
//   },

//   heroActiveDot: {
//     width: 20,
//     backgroundColor: GOLD,
//   },

//   heroShopNowButton: {
//     backgroundColor: DARK_GOLD,
//     borderRadius: 16,
//     paddingHorizontal: 18,
//     paddingVertical: 7,
//     shadowColor: '#000',
//     shadowOffset: {width: 0, height: 2},
//     shadowOpacity: 0.3,
//     shadowRadius: 3,
//     elevation: 3,
//   },

//   heroShopNowText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   // CATEGORIES

//   categorySection: {
//     paddingHorizontal: 16,
//     paddingTop: 20,
//     paddingBottom: 10,
//     backgroundColor: CREAM,
//   },

//   categoryHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },

//   categoryTitle: {
//     fontSize: 24,
//     fontWeight: '700',
//     color: DARK_GOLD,
//   },

//   genderToggleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },

//   genderPill: {
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 14,
//   },

//   genderPillActive: {
//     backgroundColor: DARK_GOLD,
//   },

//   genderPillText: {
//     fontSize: 16,
//     color: DARK_GOLD,
//     fontWeight: '500',
//   },

//   genderPillTextActive: {
//     color: '#FFFFFF',
//     fontWeight: '700',
//   },

//   categoryGrid: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   categoryCard: {
//     width: (width - 56) / 4,
//     alignItems: 'center',
//   },

//   categoryArchFrame: {
//     width: '100%',
//     height: 95,
//     borderTopLeftRadius: 45,
//     borderTopRightRadius: 45,
//     borderBottomLeftRadius: 6,
//     borderBottomRightRadius: 6,
//     borderWidth: 1.5,
//     borderColor: GOLD,
//     overflow: 'hidden',
//     backgroundColor: '#000000',
//   },

//   categoryImage: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholderArch: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#1E1E1E',
//   },

//   categoryLabel: {
//     marginTop: 8,
//     fontSize: 14,
//     color: '#666666',
//     fontWeight: '500',
//   },

//   // COLLECTION 2x2 GRID

//   collectionGridSection: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     marginTop: 10,
//     rowGap: 12,
//   },

//   collectionCard: {
//     width: (width - 44) / 2,
//     height: 145,
//     borderRadius: 10,
//     overflow: 'hidden',
//   },

//   collectionBackground: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'space-between',
//   },

//   collectionImage: {
//     borderRadius: 10,
//   },

//   collectionOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//   },

//   collectionContent: {
//     flex: 1,
//     padding: 10,
//     justifyContent: 'space-between',
//     zIndex: 2,
//     elevation: 2,
//   },

//   collectionTitle: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '700',
//     fontStyle: 'italic',
//     lineHeight: 18,
//     textShadowColor: '#000000',
//     textShadowOffset: {width: 1, height: 1},
//     textShadowRadius: 4,
//   },

//   collectionViewButton: {
//     alignSelf: 'flex-start',
//     backgroundColor: DARK_GOLD,
//     paddingHorizontal: 14,
//     paddingVertical: 4,
//     borderRadius: 10,
//   },

//   collectionViewText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '700',
//   },

//   // PROMO BANNERS

//   promoBannerContainer: {
//     width: '100%',
//     height: 190,
//     backgroundColor: '#0F1A12',
//     marginTop: 22,
//     marginBottom: 8,
//   },

//   promoBanner: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'flex-end',
//   },

//   promoBannerOverlay: {
//     flex: 1,
//     padding: 16,
//     justifyContent: 'space-between',
//     backgroundColor: 'rgba(0,0,0,0.25)',
//   },

//   promoBannerTag: {
//     color: '#C88A0B',
//     fontSize: 14,
//     letterSpacing: 2,
//     fontWeight: '800',
//   },

//   promoBannerSubTag: {
//     color: '#CCCCCC',
//     fontSize: 8,
//     letterSpacing: 1.5,
//     fontWeight: '600',
//   },

//   promoShopNowButton: {
//     alignSelf: 'flex-start',
//     backgroundColor: DARK_GOLD,
//     borderRadius: 14,
//     paddingHorizontal: 16,
//     paddingVertical: 6,
//   },

//   promoShopNowText: {
//     color: '#FFFFFF',
//     fontSize: 11,
//     fontWeight: '700',
//   },

//   // PRODUCT SECTIONS

//   productSection: {
//     paddingHorizontal: 16,
//     marginTop: 16,
//   },

//   productSectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },

//   productSectionTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: DARK_GOLD,
//   },

//   productViewAllText: {
//     fontSize: 12,
//     color: DARK_GOLD,
//     fontWeight: '600',
//   },

//   productGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     rowGap: 14,
//   },

//   productCard: {
//     width: (width - 44) / 2,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 10,
//     overflow: 'hidden',
//     shadowColor: '#000',
//     shadowOffset: {width: 0, height: 1.5},
//     shadowOpacity: 0.08,
//     shadowRadius: 4,
//     elevation: 2,
//   },

//   productImageWrapper: {
//     width: '100%',
//     height: 110,
//     backgroundColor: '#F5F5F5',
//     position: 'relative',
//   },

//   productImg: {
//     width: '100%',
//     height: '100%',
//   },

//   productPlaceholder: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#FAFAFA',
//   },

//   wishlistIconBadge: {
//     position: 'absolute',
//     top: 6,
//     right: 6,
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     backgroundColor: '#FFFFFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: {width: 0, height: 1},
//     shadowOpacity: 0.15,
//     shadowRadius: 2,
//     elevation: 2,
//   },

//   productInfo: {
//     padding: 8,
//   },

//   productTitle: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: '#222222',
//     marginBottom: 4,
//   },

//   priceRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginBottom: 3,
//   },

//   productPrice: {
//     fontSize: 10,
//     fontWeight: '700',
//     color: DARK_GOLD,
//   },

//   productOldPrice: {
//     fontSize: 9,
//     color: '#999999',
//     textDecorationLine: 'line-through',
//   },

//   metaRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },

//   ratingStars: {
//     fontSize: 9,
//     color: GOLD,
//     letterSpacing: -0.5,
//   },

//   discountBadge: {
//     fontSize: 8,
//     color: '#777777',
//     fontWeight: '600',
//   },
// });









