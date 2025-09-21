// Wedding Cards Product Data
const weddingCards = [
    {
        id: 1,
        name: "Elegant Floral",
        style: "modern",
        color: "gold",
        price: 1500,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=120&hue=30",
        description: "A beautiful modern design with elegant floral patterns perfect for spring and summer weddings."
    },
    {
        id: 2,
        name: "Elegant Floral",
        style: "modern",
        color: "silver",
        price: 1500,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=30&hue=0&brightness=120",
        description: "A beautiful modern design with elegant floral patterns in sophisticated silver finish."
    },
    {
        id: 3,
        name: "Elegant Floral",
        style: "modern",
        color: "rose-gold",
        price: 1600,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=110&hue=15&brightness=105",
        description: "A beautiful modern design with elegant floral patterns in romantic rose gold finish."
    },
    {
        id: 4,
        name: "Golden Ornate",
        style: "luxury",
        color: "gold",
        price: 2500,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=35&brightness=110",
        description: "Luxurious gold-foiled card with intricate ornate designs for an opulent wedding celebration."
    },
    {
        id: 5,
        name: "Golden Ornate",
        style: "luxury",
        color: "silver",
        price: 2500,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=25&hue=0&brightness=125",
        description: "Luxurious silver-foiled card with intricate ornate designs for an elegant wedding celebration."
    },
    {
        id: 6,
        name: "Rustic Charm",
        style: "rustic",
        color: "cream",
        price: 1200,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=40&hue=40&brightness=115",
        description: "Handcrafted with natural elements for a charming countryside wedding theme in warm cream."
    },
    {
        id: 7,
        name: "Rustic Charm",
        style: "rustic",
        color: "ivory",
        price: 1200,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=30&hue=45&brightness=120",
        description: "Handcrafted with natural elements for a charming countryside wedding theme in elegant ivory."
    },
    {
        id: 8,
        name: "Minimalist Elegance",
        style: "modern",
        color: "white",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Clean lines and simple typography for the modern couple who appreciates understated elegance in pure white."
    },
    {
        id: 9,
        name: "Minimalist Elegance",
        style: "modern",
        color: "ivory",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Clean lines and simple typography for the modern couple who appreciates understated elegance in warm ivory."
    },
    {
        id: 10,
        name: "Vintage Lace",
        style: "vintage",
        color: "cream",
        price: 1600,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=40&hue=40&brightness=115",
        description: "Delicate lace patterns inspired by vintage designs for a timeless and romantic feel in cream."
    },
    {
        id: 11,
        name: "Vintage Lace",
        style: "vintage",
        color: "blush",
        price: 1600,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=330&brightness=110",
        description: "Delicate lace patterns inspired by vintage designs for a timeless and romantic feel in blush pink."
    },
    {
        id: 12,
        name: "Royal Blue",
        style: "luxury",
        color: "navy",
        price: 2200,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=150&hue=240&brightness=70",
        description: "Deep navy with gold accents for a majestic and regal wedding celebration."
    },
    {
        id: 13,
        name: "Royal Blue",
        style: "luxury",
        color: "gold",
        price: 2200,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=35&brightness=110",
        description: "Deep royal blue with gold accents for a majestic and regal wedding celebration."
    },
    {
        id: 14,
        name: "Botanical Garden",
        style: "modern",
        color: "emerald",
        price: 1400,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=120&brightness=100",
        description: "Fresh botanical illustrations perfect for garden weddings and nature-loving couples in emerald green."
    },
    {
        id: 15,
        name: "Botanical Garden",
        style: "modern",
        color: "cream",
        price: 1400,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=40&hue=40&brightness=115",
        description: "Fresh botanical illustrations perfect for garden weddings and nature-loving couples in cream."
    },
    {
        id: 16,
        name: "Art Deco",
        style: "vintage",
        color: "gold",
        price: 1900,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Geometric patterns and bold typography inspired by the glamorous Art Deco era in gold."
    },
    {
        id: 17,
        name: "Art Deco",
        style: "vintage",
        color: "silver",
        price: 1900,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Geometric patterns and bold typography inspired by the glamorous Art Deco era in silver."
    },
    {
        id: 18,
        name: "Watercolor Dreams",
        style: "artistic",
        color: "blush",
        price: 1700,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=330&brightness=110",
        description: "Soft watercolor illustrations for a dreamy and romantic wedding invitation in blush pink."
    },
    {
        id: 19,
        name: "Watercolor Dreams",
        style: "artistic",
        color: "rose-gold",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=110&hue=15&brightness=105",
        description: "Soft watercolor illustrations for a dreamy and romantic wedding invitation in rose gold."
    },
    {
        id: 20,
        name: "Royal Heritage Scroll",
        style: "colourboard",
        color: "gold",
        price: 2800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Traditional scroll design with royal motifs for a classic Indian wedding in gold."
    },
    {
        id: 21,
        name: "Royal Heritage Scroll",
        style: "colourboard",
        color: "burgundy",
        price: 2800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Traditional scroll design with royal motifs for a classic Indian wedding in burgundy."
    },
    {
        id: 22,
        name: "Sunset Romance",
        style: "vintage",
        color: "blush",
        price: 1700,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Warm sunset colors with vintage typography for a romantic evening celebration in blush."
    },
    {
        id: 23,
        name: "Sunset Romance",
        style: "vintage",
        color: "rose-gold",
        price: 1800,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Warm sunset colors with vintage typography for a romantic evening celebration in rose gold."
    },
    {
        id: 24,
        name: "Contemporary Geometric",
        style: "modern",
        color: "navy",
        price: 1600,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Bold geometric patterns in contemporary colors for the modern couple in navy."
    },
    {
        id: 25,
        name: "Contemporary Geometric",
        style: "modern",
        color: "emerald",
        price: 1600,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Bold geometric patterns in contemporary colors for the modern couple in emerald."
    },
    {
        id: 26,
        name: "Enchanted Garden",
        style: "artistic",
        color: "emerald",
        price: 1900,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Whimsical illustrations of an enchanted garden with fairy lights and florals in emerald green."
    },
    {
        id: 27,
        name: "Enchanted Garden",
        style: "artistic",
        color: "blush",
        price: 1900,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Whimsical illustrations of an enchanted garden with fairy lights and florals in blush pink."
    },
    {
        id: 28,
        name: "Classic Monogram",
        style: "colourboard",
        color: "gold",
        price: 1500,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Elegant monogram design with classic typography for a timeless invitation in gold."
    },
    {
        id: 29,
        name: "Classic Monogram",
        style: "colourboard",
        color: "silver",
        price: 1500,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop&crop=center",
        description: "Elegant monogram design with classic typography for a timeless invitation in silver."
    },
    {
        id: 30,
        name: "Bohemian Rhapsody",
        style: "rustic",
        color: "cream",
        price: 1400,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Free-spirited bohemian design with natural elements and handcrafted details in cream."
    },
    {
        id: 31,
        name: "Bohemian Rhapsody",
        style: "rustic",
        color: "ivory",
        price: 1400,
        image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=600&fit=crop&crop=center",
        description: "Free-spirited bohemian design with natural elements and handcrafted details in ivory."
    },
    {
        id: 32,
        name: "Heritage Mandala",
        style: "colourboard",
        color: "light-red",
        price: 2400,
        image: "images/COLOUR BOARD/PhotoRoom_20210902_022514.png",
        description: "Intricate mandala patterns celebrating cultural heritage and traditions in gold.",
        hasGallery: true,
        images:[
            "images/COLOUR BOARD/PhotoRoom_20210902_022652.png",
            "images/COLOUR BOARD/PhotoRoom_20210902_022704.png"
        ]
    },
    {
        id: 33,
        name: "Heritage Mandala",
        style: "colourboard",
        color: "yellow",
        price: 2400,
        image: "images/COLOUR BOARD/PhotoRoom_20210902_022502.png",
        description: "Intricate mandala patterns celebrating cultural heritage and traditions in burgundy.",
        hasGallery: true,
        images:[
            "images/COLOUR BOARD/PhotoRoom_20210902_022606.png",
            "images/COLOUR BOARD/PhotoRoom_20210902_022622.png",
            "images/COLOUR BOARD/PhotoRoom_20210902_022636.png"

        ]
    },
    {
        id: 34,
        name: "White Screen Printing Coin",
        style: "whitescreenprintingcoin",
        color: "white",
        price: 450,
        image: "images/WSPC/PhotoRoom_20210902_025617.png",
        description: "Elegant white screen printed coin with intricate designs, perfect for wedding favors and special occasions.",
        hasGallery: true,
        images: [
            "images/WSPC/PhotoRoom_20210902_025617.png",
            "images/WSPC/PhotoRoom_20210902_025629.png",
            "images/WSPC/PhotoRoom_20210902_025643.png",
            "images/WSPC/PhotoRoom_20210902_025656.png"
        ]
    },
    {
        id: 35,
        name: "Gold Screen Printing Coin",
        style: "whitescreenprintingcoin",
        color: "gold",
        price: 550,
        image: "images/WSPC/PhotoRoom_20210902_025617.png",
        description: "Luxurious gold screen printed coin with premium finish, ideal for high-end wedding favors.",
        hasGallery: true,
        images: [
            "images/WSPC/PhotoRoom_20210902_025617.png",
            "images/WSPC/PhotoRoom_20210902_025629.png",
            "images/WSPC/PhotoRoom_20210902_025643.png",
            "images/WSPC/PhotoRoom_20210902_025656.png"
        ]
    },
    {
        id: 36,
        name: "Marble Elegance",
        style: "luxury",
        color: "white",
        price: 2100,
        image: "images/WSPC/PhotoRoom_20210902_025629.png",
        description: "Sophisticated marble-inspired design with gold foil accents for a luxurious touch in white.",
        hasGallery: true,
        images: [
            "images/WSPC/PhotoRoom_20210902_025629.png",
            "images/WSPC/PhotoRoom_20210902_025643.png",
            "images/WSPC/PhotoRoom_20210902_025656.png"
        ]
    },
    {
        id: 37,
        name: "Marble Elegance",
        style: "luxury",
        color: "ivory",
        price: 2100,
        image: "images/WSPC/PhotoRoom_20210902_025629.png",
        description: "Sophisticated marble-inspired design with gold foil accents for a luxurious touch in ivory.",
        hasGallery: true,
        images: [
            "images/WSPC/PhotoRoom_20210902_025629.png",
            "images/WSPC/PhotoRoom_20210902_025643.png",
            "images/WSPC/PhotoRoom_20210902_025656.png"
        ]
    },
    {
        id: 38,
        name: "Destination Wedding",
        style: "modern",
        color: "navy",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Travel-themed invitation perfect for destination weddings with custom map illustrations in navy."
    },
    {
        id: 39,
        name: "Destination Wedding",
        style: "modern",
        color: "emerald",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Travel-themed invitation perfect for destination weddings with custom map illustrations in emerald."
    },
    {
        id: 40,
        name: "Celestial Dreams",
        style: "artistic",
        color: "navy",
        price: 2000,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center",
        description: "Starry night sky with celestial elements for an enchanting evening celebration in navy."
    },
    {
        id: 41,
        name: "Celestial Dreams",
        style: "artistic",
        color: "rose-gold",
        price: 2100,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=110&hue=15&brightness=105",
        description: "Starry night sky with celestial elements for an enchanting evening celebration in rose gold."
    },
    {
        id: 42,
        name: "Romantic Hearts",
        style: "modern",
        color: "light-red",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=140&hue=350&brightness=120",
        description: "Elegant design with romantic heart motifs in beautiful light red for a passionate celebration."
    },
    {
        id: 43,
        name: "Romantic Hearts",
        style: "modern",
        color: "blush",
        price: 1800,
        image: "https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=400&h=600&fit=crop&crop=center&sat=130&hue=330&brightness=110",
        description: "Elegant design with romantic heart motifs in soft blush pink for a gentle celebration."
    }
];

// Export for use in other files
if (typeof module !== 'undefined') {
    module.exports = { weddingCards };
}