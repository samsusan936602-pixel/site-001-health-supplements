export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }
export const products: Product[] = [
  {
    "id": "creatine-powder",
    "title": "Micronized Creatine Monohydrate 5 g Drink Mix Powder",
    "slug": "creatine-powder",
    "description": "Winner of the 2026 Shape Fitness Award for Best Creatine Powder. In combination with resistance training, micronized Creatine powder supports muscle function and more for adults 18+. Mix one level sco",
    "longDescription": "Winner of the 2026 Shape Fitness Award for Best Creatine Powder. In combination with resistance training, micronized Creatine powder supports muscle function and more for adults 18+. Mix one level scoop into a drink to enjoy!† Additional shipping costs: New York state prohibits the sale of products that may be considered for weight loss or muscle building to individuals under age 18. Due to shipping constraints, someone 21+ must show ID and sign for this product upon delivery.",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NM_HL000822_PK002616_CREATINE_MONOHYDRATE_front_nf.png?v=1774475293",
      "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NM_HL000822_PK002616_CREATINE_MONOHYDRATE_back.jpg?v=1774475293",
      "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NM_HL000664_PK002630_CREATINE_MONOHYDRATE_shape_badge.jpg?v=1778777675",
      "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NMHL000664PK002234CREATINEMONOHYDRATE_5A21948ozfrontnf.png?v=1774475293",
      "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NMHL000664PK002630CREATINEMONOHYDRATEback.jpg?v=1774475293"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "sale"
    ],
    "rating": 4.5,
    "reviewCount": 1711,
    "variants": [
      {
        "id": "creatine-powder-v1",
        "title": "40",
        "price": 21.99,
        "available": true
      },
      {
        "id": "creatine-powder-v2",
        "title": "90",
        "price": 32.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vital-proteins-creatine",
    "title": "Creatine",
    "slug": "vital-proteins-creatine",
    "description": "20% off Creatine products* until 5/24 with code TENNIS.-->\n\nOur Creatine powder is formulated to fuel muscle growth and strength and supports recovery.**^ That way you can train hard and bounce back a",
    "longDescription": "20% off Creatine products* until 5/24 with code TENNIS.-->\n\nOur Creatine powder is formulated to fuel muscle growth and strength and supports recovery.**^ That way you can train hard and bounce back after exercise.** All this while supporting brain health.**‡\n^In combination with resistance exercise\n‡Studies show that creatine may support brain health in vegetarians and aging individuals\n**These statements have not been evaluated by the Food and Drug Administration. \nThis product is not intended",
    "price": 22.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_HERO_Creatine_2821bd61-c70a-4d55-a88f-40a37a937f24.jpg?v=1775766021",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/2_LIFESTYLE_CR.jpg?v=1775766021",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_SPF_CR.jpg?v=1775766021",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_Usage_CR.jpg?v=1775766021",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/6_BENEFITS_CR.jpg?v=1775766021"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Active Lifestyle",
      "athletic performance",
      "creatine",
      "Fitness",
      "new"
    ],
    "rating": 4.9,
    "reviewCount": 300,
    "variants": [
      {
        "id": "vital-proteins-creatine-v1",
        "title": "8.8oz",
        "price": 22.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "collagen-sparkling-waters",
    "title": "Collagen Sparkling Water",
    "slug": "collagen-sparkling-waters",
    "description": "Sip your way to better skin health in as little as 30 days.\n\nUpgrade your hydration with Vital Proteins Collagen Sparkling Water, a refreshing, fruit-flavored sparkling water made with clinically back",
    "longDescription": "Sip your way to better skin health in as little as 30 days.\n\nUpgrade your hydration with Vital Proteins Collagen Sparkling Water, a refreshing, fruit-flavored sparkling water made with clinically backed VERISOL® collagen peptides and Vitamin C. Designed for daily use, this sparkling collagen drink works as good as it tastes, with 0g sugar and no artificial sweeteners.\n\nPerfect for anyone looking to support skin health while enjoying a light, refreshing beverage, this Collagen Sparkling Water hel",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_CSW_SB.jpg?v=1772047066",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/2_CSW_SB.jpg?v=1772047066",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_SPF_CSW_SB.jpg?v=1772047066",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_USAGE_CSW_SB.jpg?v=1772047066",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/5_BENEFITS_CSW_SB.jpg?v=1772047066"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Collagen",
      "Collagen Sparkling Water",
      "new",
      "non-dtc",
      "sparkle"
    ],
    "rating": 4.6,
    "reviewCount": 944,
    "variants": [
      {
        "id": "collagen-sparkling-waters-v1",
        "title": "Strawberry Blossom / 12-ct",
        "price": 29.99,
        "available": true
      },
      {
        "id": "collagen-sparkling-waters-v2",
        "title": "Strawberry Blossom / Single",
        "price": 9.99,
        "available": false
      },
      {
        "id": "collagen-sparkling-waters-v3",
        "title": "Lemon Lime / 12-ct",
        "price": 29.99,
        "available": true
      },
      {
        "id": "collagen-sparkling-waters-v4",
        "title": "Lemon Lime / Single",
        "price": 9.99,
        "available": false
      },
      {
        "id": "collagen-sparkling-waters-v5",
        "title": "Blood Orange / 12-ct",
        "price": 29.99,
        "available": true
      },
      {
        "id": "collagen-sparkling-waters-v6",
        "title": "Blood Orange / Single",
        "price": 9.99,
        "available": false
      },
      {
        "id": "collagen-sparkling-waters-v7",
        "title": "Variety Pack / 12-ct",
        "price": 29.99,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "enhanced-collagen-complex",
    "title": "Enhanced Collagen Complex",
    "slug": "enhanced-collagen-complex",
    "description": "Vital Proteins® Enhanced Collagen Complex Capsules with clinically studied BioCell Collagen® is a convenient, premium, powerhouse blend comprised of collagen, chondroitin sulfate, and hyaluronic acid",
    "longDescription": "Vital Proteins® Enhanced Collagen Complex Capsules with clinically studied BioCell Collagen® is a convenient, premium, powerhouse blend comprised of collagen, chondroitin sulfate, and hyaluronic acid designed to support skin health, joint health and mobility from the inside out.\n\nTake 2 capsules 1-2x a day, at any time of day (60 total capsules per bottle).\n\nBioCell CollagenTM, and BioCell Collagen®, variously in name and/or design, are trademarks of BioCell Technology, LLC, and are registered i",
    "price": 45,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_HERO_PDP_ECC.jpg?v=1767632228",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/2_HERO_CP_Capsules.jpg?v=1767632229",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_COMPARISON_ECC.jpg?v=1767632298",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_SPF_ECC.jpg?v=1767632228",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/5_USAGE_ECC.jpg?v=1767632228"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Capsules",
      "healthy joints",
      "healthy skin",
      "new",
      "skin elasticity"
    ],
    "rating": 4.9,
    "reviewCount": 2424,
    "variants": [
      {
        "id": "enhanced-collagen-complex-v1",
        "title": "60 Capsules",
        "price": 45,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vp-collagen-peptides",
    "title": "Collagen Peptides - Unflavored",
    "slug": "vp-collagen-peptides",
    "description": "a {\n    text-decoration: none;\n    color: #464feb;\n}\ntr th, tr td {\n    border: 1px solid #e6e6e6;\n}\ntr th {\n    background-color: #f5f5f5;\n}\n\nFor wellness made easy. One serving daily support health",
    "longDescription": "a {\n    text-decoration: none;\n    color: #464feb;\n}\ntr th, tr td {\n    border: 1px solid #e6e6e6;\n}\ntr th {\n    background-color: #f5f5f5;\n}\n\nFor wellness made easy. One serving daily support healthy hair, skin, nails, bones and joints.**^\n \nCollagen Peptides ships in our NEW paperboard canisters. It’s the same collagen you love, now with 90% less plastic.ᵠ Ultimately all Vital Proteins collagen peptide powder varieties will transition from plastic packaging to paper-based canisters. Click her",
    "price": 27,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_HERO_CP10_Paper.jpg?v=1762971264",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_NewLook_CP10_Paper.jpg?v=1762971264",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_USAGE_CP10_Paper.jpg?v=1762971264",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/5_SPF_CP10_Paper_7192cd35-7ff8-44b1-b137-4648367c3602.jpg?v=1762971264",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/6_BENEFITS_CP10_Paper.jpg?v=1762971264"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Bestseller"
    ],
    "rating": 4.5,
    "reviewCount": 1727,
    "variants": [
      {
        "id": "vp-collagen-peptides-v1",
        "title": "9.33oz",
        "price": 27,
        "available": true
      },
      {
        "id": "vp-collagen-peptides-v2",
        "title": "19.3oz",
        "price": 45,
        "available": true
      },
      {
        "id": "vp-collagen-peptides-v3",
        "title": "5oz",
        "price": 15,
        "available": true
      },
      {
        "id": "vp-collagen-peptides-v4",
        "title": "20-ct Stick Pack Box",
        "price": 39,
        "available": true
      },
      {
        "id": "vp-collagen-peptides-v5",
        "title": "8-ct Stick Pack Box",
        "price": 13.47,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "collagen-peptides",
    "title": "Collagen Peptides Advanced - with Hyaluronic Acid & Vitamin C",
    "slug": "collagen-peptides",
    "description": "Looking to boost your scoop? Reach for this thrice-as-nice formula. In addition to collagen, which supports healthy hair, nails, skin, bones and joints,** our Collagen Peptides Advanced powder boasts",
    "longDescription": "Looking to boost your scoop? Reach for this thrice-as-nice formula. In addition to collagen, which supports healthy hair, nails, skin, bones and joints,** our Collagen Peptides Advanced powder boasts hyaluronic acid and vitamin C, powerhouse ingredients that provide glowing wellness benefits.\n\nMade With You In Mind: Certified Kosher.\n\nLids and labels for 9.33 oz. and 20 oz. may vary. There will no longer be a perforated rip tie. The contents of the product remain unchanged and the product has no",
    "price": 29.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_Hero_CPAdvanced10oz.png?v=1762272485",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/2_LIFESTYLE_CPAdvanced10oz.jpg?v=1762272485",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_Comparison_CPAdvanced10oz.jpg?v=1762272485",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_SPF_CPAdvanced10oz.jpg?v=1762272485",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/5_Usage_CPAdvanced10oz.jpg?v=1762272485"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Bestseller",
      "Capsules",
      "Collagen",
      "Collagen Peptides",
      "collagen peptides powder"
    ],
    "rating": 4.6,
    "reviewCount": 1133,
    "variants": [
      {
        "id": "collagen-peptides-v1",
        "title": "9.33oz with HA + Vitamin C",
        "price": 29.99,
        "available": true
      },
      {
        "id": "collagen-peptides-v2",
        "title": "20oz with HA + Vitamin C",
        "price": 49.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "daily-foundational-support",
    "title": "Daily Foundational Support - Unflavored",
    "slug": "daily-foundational-support",
    "description": "Bioactive Collagen Complex Daily Foundational Support** offers a clinically backed, comprehensive approach to collagen supplementation. Developed with a team of leading nutrition experts, this daily s",
    "longDescription": "Bioactive Collagen Complex Daily Foundational Support** offers a clinically backed, comprehensive approach to collagen supplementation. Developed with a team of leading nutrition experts, this daily supplement combines three types of bioactive collagen peptides with liposomal vitamin C to support collagen production.** These proven ingredients help reduce the look of fine lines and wrinkles and maintain optimal joint mobility, among other benefits.**\n \nRead the Product and Research Guide for Hea",
    "price": 59,
    "images": [
      "https://cdn.shopify.com/s/files/1/2074/9385/files/1_Hero_HCP_DFS_15oz.png?v=1772550586",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/2_LIFESTYLE_HCP_DFS.png?v=1772553643",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/3_SPF_HCP_DFS_15oz.png?v=1772553643",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/4_NewLook_HCP_DFS_15oz.png?v=1772553643",
      "https://cdn.shopify.com/s/files/1/2074/9385/files/5_USAGE_HCP_DFS_15oz.png?v=1772553643"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Collagen"
    ],
    "rating": 4.5,
    "reviewCount": 1515,
    "variants": [
      {
        "id": "daily-foundational-support-v1",
        "title": "13.9 oz",
        "price": 59,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "organic-psyllium-husk-powder",
    "title": "Micro Ingredients Organic Psyllium Husk Powder, 2 Pounds (32oz) - Unflavored",
    "slug": "organic-psyllium-husk-powder",
    "description": "Psyllium husk is a natural herbal ingredient that has a long history of use. Native to the Indian region, it provides dietary fiber and is recognized as a source of prebiotic fiber. When mixed with li",
    "longDescription": "Psyllium husk is a natural herbal ingredient that has a long history of use. Native to the Indian region, it provides dietary fiber and is recognized as a source of prebiotic fiber. When mixed with liquid, psyllium husk naturally thickens into a gel, making it a versatile ingredient for beverages, baking, and everyday use. Micro Ingredients offers authentic Indian psyllium husk known as plantago ovata, providing a high quality ingredient that retains its natural properties. For those seeking a s",
    "price": 28.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_0e20a1ea-58c1-42df-a573-5f27c20e1397.jpg?v=1783550036",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/AMZListingImage-04-SupplmentFacts_ac04ea55-26e5-4193-b09a-26c565c8f065.jpg?v=1783550038",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/AMZListingImage-03-KeyBenefits_ce85b0d3-b0eb-422e-87d9-6ba84d27bdad.jpg?v=1783550038",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/AMZListingImage-05-SuggestedUse_0cb24dda-be32-4ec6-b23e-2b407b2d153d.jpg?v=1783550038",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/AMZListingImage-07-NewPackaging_922047bd-ddc3-41db-be2f-10964ed9446c.jpg?v=1783550039"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Digestion",
      "Superfoods"
    ],
    "rating": 4.6,
    "reviewCount": 1794,
    "variants": [
      {
        "id": "organic-psyllium-husk-powder-v1",
        "title": "Default Title",
        "price": 28.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "micro-ingredients-organic-mct-oil-with-prebiotic-fiber-powder-8oz",
    "title": "Micro Ingredients Organic MCT Oil with Prebiotic Fiber Powder, 8oz",
    "slug": "micro-ingredients-organic-mct-oil-with-prebiotic-fiber-powder-8oz",
    "description": "A clean, keto-friendly source of energy made from 100% organic coconuts. This high-performance MCT oil powder delivers a powerful 70% C8 (caprylic acid) and 30% C10 (capric acid) blend to support sust",
    "longDescription": "A clean, keto-friendly source of energy made from 100% organic coconuts. This high-performance MCT oil powder delivers a powerful 70% C8 (caprylic acid) and 30% C10 (capric acid) blend to support sustained energy, mental clarity, and metabolic performance. \nHow it Works \n\n\nKeto Energy Support: Rich in fast-absorbing fatty acids to promote ketone production and fuel both brain and body \n\nPowdered Advantage: Higher concentration, quicker absorption, and gentler on the stomach than traditional MCT",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_4ab5351c-6329-4e8a-8e91-e3730d013469.png?v=1777500616",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MTP0227632th-06_3c534a50-c784-4f90-a92d-0b09e6dfb8e7.jpg?v=1777500615",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MTP0227632th-03.jpg?v=1777500615",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MTP0227632th-01_cd354daf-e938-48c7-89c0-596658ab25ce.jpg?v=1777500615",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MTP0227632th-02.jpg?v=1777500615"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [],
    "rating": 4.7,
    "reviewCount": 1458,
    "variants": [
      {
        "id": "micro-ingredients-organic-mct-oil-with-prebiotic-fiber-powder-8oz-v1",
        "title": "8oz",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "micro-ingredients-fiber-240-vegetarian-capsules",
    "title": "Micro Ingredients Fiber+, 240 Vegetarian Capsules",
    "slug": "micro-ingredients-fiber-240-vegetarian-capsules",
    "description": "Micro Ingredients Fiber+ Capsules feature a 5-in-1 formula combining fiber, prebiotics, probiotics, postbiotics, and enzymes in a convenient vegetarian capsule format. This blend includes psyllium hus",
    "longDescription": "Micro Ingredients Fiber+ Capsules feature a 5-in-1 formula combining fiber, prebiotics, probiotics, postbiotics, and enzymes in a convenient vegetarian capsule format. This blend includes psyllium husk alongside plant-based fibers such as inulin, FOS, acacia, and chia seed, paired with a diverse probiotic and postbiotic blend and digestive enzymes. Designed for simple daily use, this formula offers a streamlined way to incorporate multiple complementary components into one routine. \nPackaging &a",
    "price": 19.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_51ebca99-0635-468b-b861-28e6a556b904.png?v=1775082131",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-FIB240632th-06.jpg?v=1775082132",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-FIB240632th-03.jpg?v=1775082132",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-FIB240632th-01.jpg?v=1775082131",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-FIB240632th-07.jpg?v=1775082132"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [],
    "rating": 4.6,
    "reviewCount": 1349,
    "variants": [
      {
        "id": "micro-ingredients-fiber-240-vegetarian-capsules-v1",
        "title": "240 Capsules",
        "price": 19.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "micro-ingredients-mens-probiotics-40-strains-100-billion-cfu-120-vegetarian-capsules",
    "title": "Micro Ingredients Men's Probiotics 40 strains 100 billion CFU, 120 Vegetarian Capsules",
    "slug": "micro-ingredients-mens-probiotics-40-strains-100-billion-cfu-120-vegetarian-capsules",
    "description": "Micro Ingredients Probiotics for Men features a comprehensive blend of probiotic strains combined with prebiotics, postbiotics, digestive enzymes, and men-focused botanical ingredients. This multi-com",
    "longDescription": "Micro Ingredients Probiotics for Men features a comprehensive blend of probiotic strains combined with prebiotics, postbiotics, digestive enzymes, and men-focused botanical ingredients. This multi-component formula includes 40 probiotic strains delivering 100 billion CFU per serving, paired with ingredients such as saw palmetto, pumpkin seed, and lycopene. Designed in a convenient vegetarian capsule format, it offers a streamlined way to incorporate multiple supplement components into a daily ro",
    "price": 21.99,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_e8e15eb4-595d-43f1-8398-f51f645bb22a.png?v=1774299857",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MEN120610th-03.jpg?v=1774299857",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MEN120610th-01.jpg?v=1774299857",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MEN120610th-02.jpg?v=1774299857",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/BA-MI-MEN120610th-06.jpg?v=1774299857"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [],
    "rating": 4.9,
    "reviewCount": 2011,
    "variants": [
      {
        "id": "micro-ingredients-mens-probiotics-40-strains-100-billion-cfu-120-vegetarian-capsules-v1",
        "title": "120 Capsules",
        "price": 21.99,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "premium-pure-collagen-peptides-powder",
    "title": "Micro Ingredients Multi Collagen Peptides Powder - Hydrolyzed Protein Peptides (Type I,II,III,V,X) with Hyaluronic Acid, Biotin & Vitamin C Unflavored",
    "slug": "premium-pure-collagen-peptides-powder",
    "description": "Micro Ingredients 8 in 1 full spectrum hydrolyzed collagen peptides powder. The ultimate anti-aging complex that offers up to 11g of pure pasture raised collagen peptides per serving. Created with",
    "longDescription": "Micro Ingredients 8 in 1 full spectrum hydrolyzed collagen peptides powder. The ultimate anti-aging complex that offers up to 11g of pure pasture raised collagen peptides per serving. Created with premium hydrolyzed collagen for complete and efficient absorption that nourishes the hair, skin, nails, and joints. \nPackaging Options\n\n1 lb / 2 lbs powder: Comes with a scoop; offers 41, 64, or 82 servings\n15.6 oz packet: Includes 40 convenient individual servings\n\nHow It Works\n\n\nComprehensive coll",
    "price": 34.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_916f566b-2ac3-4c99-b021-72ecda3d1114.png?v=1772757078",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Collagen_2_1.jpg?v=1772757078",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Walmart_77775938-5e53-4eb7-9c75-0e889d6c526f.png?v=1773791460",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Collagen_2_13e268c5-c787-4a08-a63e-17cd3cb633e9.jpg?v=1773791460",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Walmart_26f920c8-7ec5-4fc4-a184-4a2782c41897.png?v=1772757078"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Beauty",
      "MCF"
    ],
    "rating": 4.8,
    "reviewCount": 2027,
    "variants": [
      {
        "id": "premium-pure-collagen-peptides-powder-v1",
        "title": "1 lb",
        "price": 34.95,
        "available": true
      },
      {
        "id": "premium-pure-collagen-peptides-powder-v2",
        "title": "2 lb",
        "price": 49.95,
        "available": true
      },
      {
        "id": "premium-pure-collagen-peptides-powder-v3",
        "title": "40 Packets",
        "price": 38.95,
        "available": true
      },
      {
        "id": "premium-pure-collagen-peptides-powder-v4",
        "title": "2 lb Chocolate",
        "price": 49.95,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "hyaluronic-acid-powder",
    "title": "Micro Ingredients Hyaluronic Acid Powder, DIY Facial Serum, Skin Hydration Care Formula",
    "slug": "hyaluronic-acid-powder",
    "description": "A pure, cosmetic-grade Sodium Hyaluronate (Low Molecular Weight) powder designed for fast, deep hydration and skin support—free from fillers or harsh additives.\n\n\n\nHow it works\n\nFast-Acting Moisture:",
    "longDescription": "A pure, cosmetic-grade Sodium Hyaluronate (Low Molecular Weight) powder designed for fast, deep hydration and skin support—free from fillers or harsh additives.\n\n\n\nHow it works\n\nFast-Acting Moisture: Water-soluble within 2 hours to help hydrate dry, aging skin and erase wrinkles.\nYouthful Skin Support: Promotes elasticity, smooth texture, and visible skin vitality\nDual Use: Apply it to skin or take it daily with or between meals by adding it to a shake or smooth for internal support\nScoop inclu",
    "price": 36.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Walmart_220.png?v=1771965411",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/HAA_2_98f10f94-ceda-4fb4-9e55-818cc15ffab0.jpg?v=1771965411",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/web_33f8c2f1-e3ce-4e00-a908-4a5604026cc6.jpg?v=1771965411",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/HAA_2_2c9c8772-dcbf-45ce-a209-86f332345e37.jpg?v=1771965411",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/HAA_3_1.jpg?v=1771965411"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Antioxidant",
      "Beauty"
    ],
    "rating": 4.5,
    "reviewCount": 1566,
    "variants": [
      {
        "id": "hyaluronic-acid-powder-v1",
        "title": "100 Grams - 1,000 Servings",
        "price": 36.95,
        "available": true
      },
      {
        "id": "hyaluronic-acid-powder-v2",
        "title": "50 Grams - 500 Servings",
        "price": 24.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vitamin-d3-plus-k2-mk-7",
    "title": "Micro Ingredients Vitamin D3 K2 Supplement Softgels",
    "slug": "vitamin-d3-plus-k2-mk-7",
    "description": "High-Potency D3 + K2 with Coconut Oil\nMicro Ingredients double strength 2 in 1 vitamin D3 + K2 coconut oil softgels. Support your bones, joints, heart, and immune health with a clean, bioavailabl",
    "longDescription": "High-Potency D3 + K2 with Coconut Oil\nMicro Ingredients double strength 2 in 1 vitamin D3 + K2 coconut oil softgels. Support your bones, joints, heart, and immune health with a clean, bioavailable blend of vitamin D3 (cholecalciferol) and top grade menaquinone vitamin K2 form (MK7).\n\n\n\nPackaging&amp; Dosage Options\n\n180 / 240 / 300 softgels – Easy to take, one-per-day formula\n\nChoose from 10,000 IU or 50,000 IU of D3 + 200 mcg of K2\n\n\nHow it works\n\nTargeted calcium delivery: Vitamin D3 &amp",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_bac720a2-e5cf-40b7-b182-9a7e9a04bd9e.png?v=1772756437",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/D3K2-04_6eaab800-4398-4f51-9531-9988e6fde150.jpg?v=1772756437",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/new-old_6a4fd6f2-7d26-4c4e-ad5f-f0b2aecadc03.jpg?v=1772756437",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/B07YMJLTR6.pt02.jpg?v=1772756437",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Walmart_3f765437-1319-4868-97fe-fe1ca78510f7.png?v=1772756437"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Immunity Support",
      "Joint",
      "MCF",
      "vitamin"
    ],
    "rating": 4.4,
    "reviewCount": 2955,
    "variants": [
      {
        "id": "vitamin-d3-plus-k2-mk-7-v1",
        "title": "10000IU-180 Softgels",
        "price": 24.95,
        "available": true
      },
      {
        "id": "vitamin-d3-plus-k2-mk-7-v2",
        "title": "10000IU-300 Softgels",
        "price": 34.95,
        "available": true
      },
      {
        "id": "vitamin-d3-plus-k2-mk-7-v3",
        "title": "50000IU-240 Softgels",
        "price": 39.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "micro-ingredients-pure-turmeric-curcumin-supplement-1-000mg-95-curcuminoids",
    "title": "Micro Ingredients Turmeric Curcumin 1,000mg | 95% Curcuminoids with Black Pepper & MCT Oil for Ultimate Absorption, No Filler, No GMO - 120 Vegetarian Capsules",
    "slug": "micro-ingredients-pure-turmeric-curcumin-supplement-1-000mg-95-curcuminoids",
    "description": "Micro Ingredients offers a 6-in-1 Pure Turmeric Curcumin 1,000mg Complex. A potent turmeric root extract with 95% active curcuminoids. 120 veggie capsules that feature raw, active ingredients with no",
    "longDescription": "Micro Ingredients offers a 6-in-1 Pure Turmeric Curcumin 1,000mg Complex. A potent turmeric root extract with 95% active curcuminoids. 120 veggie capsules that feature raw, active ingredients with no fillers.\nMajority of turmeric products are mostly turmeric with low levels of curcumin, while ours is 95% pure curcumin. Curcumin is the active component of turmeric that holds all its health benefits.\nTurmeric is an ancient, trusted herb that contains powerful active compounds for supporting joint",
    "price": 26.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_02b88450-976a-42d2-9c0c-330ce8b57d5d.png?v=1772574481",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/PureTurmericCurcumin95_120VeggieCapsules_2_c96e14d9-0358-491f-87a7-c9a05301ea70.jpg?v=1772574481",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/PureTurmericCurcumin95_120VeggieCapsules_3_d7559eb0-39f5-42ed-90c8-4d8c6a87f26d.jpg?v=1772574481",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/image_99.jpg?v=1772574481",
      "https://cdn.shopify.com/s/files/1/1866/1287/files/PureTurmericCurcumin95_120VeggieCapsules_6.jpg?v=1772574481"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [],
    "rating": 4.6,
    "reviewCount": 217,
    "variants": [
      {
        "id": "micro-ingredients-pure-turmeric-curcumin-supplement-1-000mg-95-curcuminoids-v1",
        "title": "Default Title",
        "price": 26.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-organic-turmeric",
    "title": "Nutricost Organic Turmeric Powder",
    "slug": "nutricost-organic-turmeric",
    "description": "USDA certified organic: Nutricost's turmeric powder is sourced from organic farms, ensuring it is free from synthetic pesticides and GMOs.\nVersatile and convenient: This turmeric powder can be easily",
    "longDescription": "USDA certified organic: Nutricost's turmeric powder is sourced from organic farms, ensuring it is free from synthetic pesticides and GMOs.\nVersatile and convenient: This turmeric powder can be easily incorporated into your cooking, baking, smoothies and more, providing a convenient way to add the goodness of turmeric to your diet.\nHigh quantity: With 1 pound providing a whopping 227 servings per bottle, this generous size allows you to enjoy the benefits of turmeric for an extended period witho",
    "price": 11.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicTurmericUF_2LB_2750CC_Front_Square.jpg?v=1745436058",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicTurmericUF_2LB_2750CC_SFP_Square.jpg?v=1745436058",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicTurmericUF_2LB_2750CC_RecUse_Square.jpg?v=1745436058",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicTurmericPowder_1LB_43OZ_Front1_Square.jpg?v=1760734104",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicTurmericPowder_1LB_43OZ_RecUse_Square.jpg?v=1760734104"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "all items"
    ],
    "rating": 4.9,
    "reviewCount": 697,
    "variants": [
      {
        "id": "nutricost-organic-turmeric-v1",
        "title": "8 OZ",
        "price": 11.97,
        "available": false
      },
      {
        "id": "nutricost-organic-turmeric-v2",
        "title": "1 LBS",
        "price": 17.97,
        "available": true
      },
      {
        "id": "nutricost-organic-turmeric-v3",
        "title": "2 LBS",
        "price": 24.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-creatine-monohydrate-powder-500-grams",
    "title": "Nutricost Creatine Monohydrate Powder",
    "slug": "nutricost-creatine-monohydrate-powder-500-grams",
    "description": "High Quality Micronized Creatine Monohydrate\nGet The Strength and Endurance You've Been Working For\n500 Grams/ I KG of Creatine Monohydrate Per Bottle\n5 Grams Per Serving (Scoop Included)\nOur Creatin",
    "longDescription": "High Quality Micronized Creatine Monohydrate\nGet The Strength and Endurance You've Been Working For\n500 Grams/ I KG of Creatine Monohydrate Per Bottle\n5 Grams Per Serving (Scoop Included)\nOur Creatine Monohydrate provides you with an ultra premium quality product at a fraction of the cost of many other brands. Our customers love this pre and post-workout supplement as much as we do.  \n\nCreatine Monohydrate Pineapple Mango (500 GM).\n⚠️WARNING: Consuming this product can expose you to chemicals i",
    "price": 18.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Unflavored_500G_Front_SQUARE_98526928-e1cc-4ff6-9918-430654760159.jpg?v=1760650358",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Unflavored_500G_SFP_SQUARE_72b4208e-51d7-42f8-8147-d2502f9c3035.jpg?v=1760650358",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Unflavored_500G_SuggUse_SQUARE_117aa9ba-124f-4063-8209-b3fe2cae91b3.jpg?v=1760650358",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/products/nutricost-creatine-monohydrate-powder-601968.jpg?v=1760650358",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydratePowder_UF_1KG_2500CC_SFP_Square.jpg?v=1760650358"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items",
      "best seller",
      "Special"
    ],
    "rating": 4.4,
    "reviewCount": 2208,
    "variants": [
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v1",
        "title": "Unflavored / 300 G",
        "price": 18.97,
        "available": false
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v2",
        "title": "Unflavored / 500 G",
        "price": 23.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v3",
        "title": "Unflavored / 1 KG",
        "price": 46.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v4",
        "title": "Blue Raspberry / 300 G",
        "price": 16.97,
        "available": false
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v5",
        "title": "Blue Raspberry / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v6",
        "title": "Fruit Punch / 300 G",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v7",
        "title": "Fruit Punch / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v8",
        "title": "Watermelon / 300 G",
        "price": 16.97,
        "available": false
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v9",
        "title": "Watermelon / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v10",
        "title": "Sour Watermelon / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v11",
        "title": "Pineapple Mango / 300 G",
        "price": 16.97,
        "available": false
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v12",
        "title": "Pineapple Mango / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v13",
        "title": "Grape / 300 G",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v14",
        "title": "Mandarin Orange / 300 G",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v15",
        "title": "Mandarin Orange / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v16",
        "title": "Coastal Explosion / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v17",
        "title": "Coastal Explosion / 30 SERV",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v18",
        "title": "Shaq's Berry Blast / 300 G",
        "price": 18.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v19",
        "title": "Shaq's Berry Blast / 500 G",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v20",
        "title": "Frozen Lemonade / 30 SERV",
        "price": 16.97,
        "available": false
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v21",
        "title": "Island Cooler / 30 SERV",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v22",
        "title": "Red Alert / 30 SERV",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v23",
        "title": "Green Behemoth / 30 SERV",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-monohydrate-powder-500-grams-v24",
        "title": "White Behemoth / 30 SERV",
        "price": 16.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-clear-whey-protein-isolate",
    "title": "Nutricost Clear Whey Protein Isolate",
    "slug": "nutricost-clear-whey-protein-isolate",
    "description": "Enjoy a refreshing fruit punch flavor\nEnjoy a refreshing blue raspberry flavor\nEnjoy a refreshing grape flavor\nEach serving provides 20 grams of protein\nContains zero added sugar and mixes easily wit",
    "longDescription": "Enjoy a refreshing fruit punch flavor\nEnjoy a refreshing blue raspberry flavor\nEnjoy a refreshing grape flavor\nEach serving provides 20 grams of protein\nContains zero added sugar and mixes easily with water\nEach bottle contains 1 pound of whey protein isolate\n\nManufactured in a NSF Certified, GMP-compliant facility \n\n\nSpecific warning for Electric Grape and Blue Razz Pop. \n ⚠️WARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to",
    "price": 38.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_Front_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_SFP_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_RecUse_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_ConcordGrape_1LB_1500CC_Front_Square.jpg?v=1765838230",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_ConcordGrape_1LB_1500CC_SFP_Square.jpg?v=1765838230"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.8,
    "reviewCount": 2589,
    "variants": [
      {
        "id": "nutricost-clear-whey-protein-isolate-v1",
        "title": "Tropical Punch",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-v2",
        "title": "Concord Grape",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-v3",
        "title": "Berry Blast",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-v4",
        "title": "Strawberry Banana",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-v5",
        "title": "Blue Razz Pop",
        "price": 36.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-v6",
        "title": "Electric Grape",
        "price": 36.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-whey-protein-concentrate-powder-5-lbs",
    "title": "Nutricost Whey Protein Concentrate Powder",
    "slug": "nutricost-whey-protein-concentrate-powder-5-lbs",
    "description": "Undenatured, Whey Protein Concentrate\n2LBS or 5LBS Per Bottle\n\nDelicious Milk Chocolate, Vanilla, Chocolate Peanut Butter, &amp; Strawberry Milkshake Flavored Whey Protein Concentrate\n\nNon-GMO &amp;",
    "longDescription": "Undenatured, Whey Protein Concentrate\n2LBS or 5LBS Per Bottle\n\nDelicious Milk Chocolate, Vanilla, Chocolate Peanut Butter, &amp; Strawberry Milkshake Flavored Whey Protein Concentrate\n\nNon-GMO &amp; Gluten Free\nMade in a GMP Compliant, FDA Registered Facility\n\nSpecific Warning for Whey Protein Concentrate Unflavored (5 LB), Chocolate (5 LB), Chocolate Peanut Butter (2 LB, 5 LB), Vanilla (2 LB, 5 LB) and Shaq Double Chocolate (2 LB). \n⚠️ WARNING: Consuming this product can expose you to chemical",
    "price": 51.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPC_Chocolate_2LB_2750CC_Front_Square_906cc793-3c2c-497a-ac90-c8265275b423.jpg?v=1784149278",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPC_Chocolate_2LB_2750CC_SFP_Square_40c8caf8-2bdb-4a40-b12c-e95d7cfff576.jpg?v=1784149286",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPC_Chocolate_2LB_2750CC_RecUse_Square_1937b4c5-726f-49fb-aa41-2a771a3e2c02.jpg?v=1784149292",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPC_Vanilla_2LB_2750CC_Front_Square_b1e55d34-9c12-4401-9bcb-1f5c29ef1de9.jpg?v=1731703879",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPC_Vanilla_2LB_2750CC_SFP_Square_aaa477a4-bafc-439d-af74-3f7dff0a94e2.jpg?v=1731703879"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.5,
    "reviewCount": 2288,
    "variants": [
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v1",
        "title": "Vanilla / 1.5 lbs",
        "price": 51.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v2",
        "title": "Vanilla / 2 lbs",
        "price": 60.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v3",
        "title": "Vanilla / 5 lbs",
        "price": 120.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v4",
        "title": "Milk Chocolate / 2 lbs",
        "price": 60.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v5",
        "title": "Milk Chocolate / 5 lbs",
        "price": 120.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v6",
        "title": "Milk Chocolate / 1.5 lb",
        "price": 51.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v7",
        "title": "Unflavored / 2 lbs",
        "price": 60.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v8",
        "title": "Unflavored / 5 lbs",
        "price": 120.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v9",
        "title": "Chocolate Peanut Butter / 2 lbs",
        "price": 60.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v10",
        "title": "Chocolate Peanut Butter / 5 lbs",
        "price": 120.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v11",
        "title": "Strawberry Milkshake / 2 lbs",
        "price": 60.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v12",
        "title": "Strawberry Milkshake / 5 lbs",
        "price": 120.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v13",
        "title": "Pineapple Cream / 2 lbs",
        "price": 60.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v14",
        "title": "Pineapple Cream / 5 lbs",
        "price": 120.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v15",
        "title": "Churro / 2 lbs",
        "price": 60.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v16",
        "title": "Cookies N' Cream / 1.5 lbs",
        "price": 32.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v17",
        "title": "Shaq's Double Double Chocolate / 2 lbs",
        "price": 62.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v18",
        "title": "Strawberry Banana / 2 lbs",
        "price": 60.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v19",
        "title": "S'mores / 2 lbs",
        "price": 60.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-concentrate-powder-5-lbs-v20",
        "title": "Pumpkin Spice / 5 lbs",
        "price": 120.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-bcaa-powder",
    "title": "Nutricost BCAA Powder",
    "slug": "nutricost-bcaa-powder",
    "description": "6g Of High Quality BCAA In Every Serving (Scoop Included)\nOptimum Blend of BCAAs For A Great Source of Aminos\n2:1:1 Ratio, Raspberry Lemonade flavor, 30 Servings\nNon-GMO, Gluten Free, 3rd Party Teste",
    "longDescription": "6g Of High Quality BCAA In Every Serving (Scoop Included)\nOptimum Blend of BCAAs For A Great Source of Aminos\n2:1:1 Ratio, Raspberry Lemonade flavor, 30 Servings\nNon-GMO, Gluten Free, 3rd Party Tested\n\nMade in a NSF Certified, GMP Compliant, FDA Registered Facility\n\n\n⚠️\nWARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to cause birth defects or other reproductive harm. For more information, go to www.P65Warnings.ca.gov/food.",
    "price": 15.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTCP_BCAA_Watermelon_30SERV_20OZ_Front1_Square.jpg?v=1760719437",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTCP_BCAA_Watermelon_30SERV_20OZ_SFP_Square.jpg?v=1760719437",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTCP_BCAA_Watermelon_30SERV_20OZ_RecUse_Square.jpg?v=1760719437",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA_Grape_30SERV_20OZ_Front1_Square_4f1ed31a-501d-496d-bcc3-40fd49d01cc7.jpg?v=1760719437",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA_Grape_30SERV_20OZ_SFP_Square_0a467a36-fe7f-48b2-98d5-e408d818075b.jpg?v=1760719437"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.8,
    "reviewCount": 1864,
    "variants": [
      {
        "id": "nutricost-bcaa-powder-v1",
        "title": "Unflavored / 30 Servings",
        "price": 15.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v2",
        "title": "Unflavored / 60 Servings",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v3",
        "title": "Unflavored / 90 Servings",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v4",
        "title": "Unflavored / 150 Servings",
        "price": 41.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v5",
        "title": "Watermelon / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v6",
        "title": "Watermelon / 60 Servings",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v7",
        "title": "Watermelon / 90 Servings",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v8",
        "title": "Watermelon / 120 Servings",
        "price": 46.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v9",
        "title": "Grape / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v10",
        "title": "Grape / 60 Servings",
        "price": 30.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v11",
        "title": "Grape / 90 Servings",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v12",
        "title": "Grape / 120 Servings",
        "price": 52.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v13",
        "title": "Pineapple / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v14",
        "title": "Pineapple / 60 Servings",
        "price": 30.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v15",
        "title": "Pineapple / 90 Servings",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v16",
        "title": "Raspberry Lemonade / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v17",
        "title": "Raspberry Lemonade / 60 Servings",
        "price": 30.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v18",
        "title": "Raspberry Lemonade / 90 Servings",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v19",
        "title": "Strawberry Kiwi / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v20",
        "title": "Strawberry Kiwi / 60 Servings",
        "price": 30.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v21",
        "title": "Strawberry Kiwi / 90 Servings",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v22",
        "title": "Peach Pear / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v23",
        "title": "Pomegranate Guava / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v24",
        "title": "Orchard Fruit / 30 Servings",
        "price": 19.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v25",
        "title": "Green Apple / 60 Servings",
        "price": 30.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v26",
        "title": "Green Apple / 120 Servings",
        "price": 52.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-powder-v27",
        "title": "Orange Mango / 60 Servings",
        "price": 30.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-chicken-bone-broth-protein-chicken-flavored",
    "title": "Nutricost Chicken Bone Broth Protein",
    "slug": "nutricost-chicken-bone-broth-protein-chicken-flavored",
    "description": "Rich Chicken Flavor: Enjoy the full-bodied taste of chicken in a convenient, easy-to-use powder form.\nHigh Versatility: Perfect for enhancing soups, gravies, or any recipe needing a touch of savory d",
    "longDescription": "Rich Chicken Flavor: Enjoy the full-bodied taste of chicken in a convenient, easy-to-use powder form.\nHigh Versatility: Perfect for enhancing soups, gravies, or any recipe needing a touch of savory depth.\nConvenient Nutrition: Offers a simple and effective way to incorporate the savory goodness of chicken bone broth into your daily diet without any fuss.\nGMP Compliant: Manufactured under stringent Good Manufacturing Practices, ensuring consistency in every batch.\nThird-Party Tested: Independent",
    "price": 32.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ChickenBoneProtein-ChickenFlavored_20SERV_1500CC_Front_Square.jpg?v=1731700346",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ChickenBoneProtein-ChickenFlavored_20SERV_1500CC_SFP_Square.jpg?v=1746651372",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ChickenBoneProtein-ChickenFlavored_20SERV_1500CC_RecUse_Square.jpg?v=1746651372",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ChickenBoneBrothProtein_20SERV_1500CC_Front_Square_26cc70ee-b578-423e-bb55-2c2bf373beff.jpg?v=1741111054",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ChickenBoneBrothProtein_20SERV_1500CC_SFP_Square_613f9874-c6d3-4f80-96a9-75107e084c1a.jpg?v=1741111054"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.6,
    "reviewCount": 3041,
    "variants": [
      {
        "id": "nutricost-chicken-bone-broth-protein-chicken-flavored-v1",
        "title": "Chicken Flavored",
        "price": 32.97,
        "available": true
      },
      {
        "id": "nutricost-chicken-bone-broth-protein-chicken-flavored-v2",
        "title": "Chicken Soup",
        "price": 32.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-acetyl-l-carnitine-500mg-180-capsules",
    "title": "Nutricost Acetyl L-Carnitine Capsules",
    "slug": "nutricost-acetyl-l-carnitine-500mg-180-capsules",
    "description": "Pure Acetyl L-Carnitine: Each capsule contains 500mg of Acetyl L-Carnitine, ensuring you receive a potent dose of this important amino acid derivative.\n180 capsules per bottle: With 180 capsules in e",
    "longDescription": "Pure Acetyl L-Carnitine: Each capsule contains 500mg of Acetyl L-Carnitine, ensuring you receive a potent dose of this important amino acid derivative.\n180 capsules per bottle: With 180 capsules in each bottle, you have a generous supply of Acetyl L-Carnitine to last you for an extended period, allowing for consistent usage.\nConvenient daily serving: With a recommended serving size of just one capsule per day, Nutricost Acetyl L-Carnitine is easy to incorporate into your daily routine, providin",
    "price": 20.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_AcetylLCarntine_500MG_30CAP_Front1_54cf4ed2-afc2-4528-bbc0-efed38f61889.jpg?v=1741969779",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_AcetylLCarntine_500MG_30CAP_SFP_34286aba-4001-4dc3-aa8a-c5d7c58e47a6.jpg?v=1741969779",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_AcetylLCarntine_500MG_30CAP_RecUse.jpg?v=1741969779",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_AcetylL-Carnitine_500mgX3_90CAP_225CC_Front_Square.jpg?v=1771362192",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_AcetylL-Carnitine_500mgX3_90CAP_225CC_SFP_Square.jpg?v=1771362192"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.8,
    "reviewCount": 1520,
    "variants": [
      {
        "id": "nutricost-acetyl-l-carnitine-500mg-180-capsules-v1",
        "title": "180 Capsules",
        "price": 20.97,
        "available": true
      },
      {
        "id": "nutricost-acetyl-l-carnitine-500mg-180-capsules-v2",
        "title": "30 Capsules",
        "price": 10.97,
        "available": true
      },
      {
        "id": "nutricost-acetyl-l-carnitine-500mg-180-capsules-v3",
        "title": "90 Capsules",
        "price": 14.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-pre-workout-complex-powder-30-servings",
    "title": "Nutricost Pre-X Workout Complex Powder",
    "slug": "nutricost-pre-workout-complex-powder-30-servings",
    "description": "15 Grams Of High Quality Pre-Workout Formula In Every Serving\n30/60 Servings In Every Bottle (Scoop Included)\nNutricost Pre-Workout Powder Contains L-Citrulline, Beta Alanine, Taurine, Nitrosigine, C",
    "longDescription": "15 Grams Of High Quality Pre-Workout Formula In Every Serving\n30/60 Servings In Every Bottle (Scoop Included)\nNutricost Pre-Workout Powder Contains L-Citrulline, Beta Alanine, Taurine, Nitrosigine, Caffeine Anhydrous, Theobromine, Huperzine A, Niacin, Vitamin B6, and Vitamin B12\nVegetarian Friendly, Non-GMO, Gluten Free, and 3rd Party Tested\nMade in a GMP Compliant, FDA Registered Facility\n\nSpecific Warning for Pre-X Fruit Punch (60 SERV), Blue Raspberry (60 SERV). \n⚠️ WARNING: Consuming this p",
    "price": 27.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-X_BlueRaspberry_30SERV_25OZ_Front_Square.jpg?v=1784156900",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-X_BlueRaspberry_30SERV_25OZ_SFP_Square.jpg?v=1784156911",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-X_BlueRaspberry_30SERV_25OZ_RecUse_Square.jpg?v=1784156925",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Pre-XWatermelon_30serv_Front.jpg?v=1768516179",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Pre-XWatermelon_30serv_SuggUse.jpg?v=1768516179"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "all items"
    ],
    "rating": 4.5,
    "reviewCount": 1612,
    "variants": [
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v1",
        "title": "Blue Raspberry / 30 Servings",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v2",
        "title": "Blue Raspberry / 60 Servings",
        "price": 41.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v3",
        "title": "Watermelon / 30 Servings",
        "price": 27.97,
        "available": false
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v4",
        "title": "Watermelon / 60 Servings",
        "price": 41.97,
        "available": false
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v5",
        "title": "Fruit Punch / 30 Servings",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v6",
        "title": "Fruit Punch / 60 Servings",
        "price": 41.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v7",
        "title": "Grape / 30 Servings",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v8",
        "title": "Grape / 60 Servings",
        "price": 41.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v9",
        "title": "Peach Mango / 30 Servings",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-pre-workout-complex-powder-30-servings-v10",
        "title": "Peach Mango / 60 Servings",
        "price": 41.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-eaa-powder",
    "title": "Nutricost EAA Powder",
    "slug": "nutricost-eaa-powder",
    "description": "Nutricost EAA Powder has an optimum blend of essential amino acids and contains 8g of EAAs in every serving, 30 servings per container.\nIncludes 2:1:1 Instantized BCAAs (L-Leucine, L-Isoleucine, L-Va",
    "longDescription": "Nutricost EAA Powder has an optimum blend of essential amino acids and contains 8g of EAAs in every serving, 30 servings per container.\nIncludes 2:1:1 Instantized BCAAs (L-Leucine, L-Isoleucine, L-Valine) as well as L-Lysine HCl, L-Threonine, L-Phenylalanine, L-Histidine, L-Tryptophan and L-Methionine.\nEach batch of every product is tested by independent, ISO-accredited laboratories to insure safety and quality.\nOur Essential Amino Acids are manufactured in a GMP Compliant and FDA Registered Fa",
    "price": 21.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_EAA_BlueRaspberry_30SERV_20OZ_Front_Square.jpg?v=1738964098",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_EAA_BlueRaspberry_30SERV_20OZ_SFP_Square.jpg?v=1738964098",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_EAA_BlueRaspberry_30SERV_20OZ_RecUse_Square.jpg?v=1745447063",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/products/nutricost-eaa-powder-281262.jpg?v=1745447063",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/products/nutricost-eaa-powder-939334.jpg?v=1745447063"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "all items"
    ],
    "rating": 4.4,
    "reviewCount": 1995,
    "variants": [
      {
        "id": "nutricost-eaa-powder-v1",
        "title": "Blue Raspberry",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-eaa-powder-v2",
        "title": "Fruit Punch",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-eaa-powder-v3",
        "title": "Peach Mango",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-eaa-powder-v4",
        "title": "POG",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-eaa-powder-v5",
        "title": "Unflavored",
        "price": 20.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings",
    "title": "Nutricost Ketone BHB Salt 4-in-1 Powder",
    "slug": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings",
    "description": "30 Servings for Extended Support: With 30 servings per bottle, Nutricost's BHB Salts Drink Mix offers a generous supply to fuel your wellness journey for an extended period.\n5g of BHB Salts per Servi",
    "longDescription": "30 Servings for Extended Support: With 30 servings per bottle, Nutricost's BHB Salts Drink Mix offers a generous supply to fuel your wellness journey for an extended period.\n5g of BHB Salts per Serving: Each serving delivers 5g of BHB salts, providing a potent source of exogenous ketones to support your energy levels and metabolic function.\nManufactured in GMP Compliant Facility: Rest assured knowing that each bottle is produced in an NSF Certified GMP Compliant facility, ensuring strict adhere",
    "price": 35.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/nutricost-ketone-bhb-salt-4-in-1-powder-flavored-932610.jpg?v=1752245137",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BHB_RB2__PeachMango_30SERV_20OZ_SFP_SQUARE.jpg?v=1752245137",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BHB_RB2__PeachMango_30SERV_20OZ_SuggUse_SQUARE.jpg?v=1752245137",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BHB_UF_30SERV_43OZ_Front_Square_1.jpg?v=1752608577",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BHB_UF_30SERV_43OZ_SFP_Square_1.jpg?v=1752608577"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "all items",
      "Els PW 13877",
      "lead"
    ],
    "rating": 4.7,
    "reviewCount": 1839,
    "variants": [
      {
        "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings-v1",
        "title": "Fruit Punch",
        "price": 35.97,
        "available": true
      },
      {
        "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings-v2",
        "title": "Green Apple",
        "price": 35.97,
        "available": false
      },
      {
        "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings-v3",
        "title": "Peach Mango",
        "price": 35.97,
        "available": true
      },
      {
        "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings-v4",
        "title": "Strawberry Lemonade",
        "price": 35.97,
        "available": true
      },
      {
        "id": "nutricost-ketone-bhb-salt-4-in-1-powder-20-servings-v5",
        "title": "Unflavored",
        "price": 49.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-vitamin-b12-2000mcg-240-capsules",
    "title": "Nutricost Vitamin B12 Capsules",
    "slug": "nutricost-vitamin-b12-2000mcg-240-capsules",
    "description": "120 or 240 Capsules of Vitamin B12 In Each Bottle\n1000, 2000, or 5000 mcg of Vitamin B12 (Methylcobalamin) in each (Vegetarian) Capsule\nHigh Quality B12, Vegetarian Friendly, Non-GMO, Gluten Free\nTes",
    "longDescription": "120 or 240 Capsules of Vitamin B12 In Each Bottle\n1000, 2000, or 5000 mcg of Vitamin B12 (Methylcobalamin) in each (Vegetarian) Capsule\nHigh Quality B12, Vegetarian Friendly, Non-GMO, Gluten Free\nTested by Independent (3rd Party), ISO-Accredited Laboratories\nMade in a GMP Compliant, FDA Registered Facility\n\n  ⚠️WARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to cause birth defects or other reproductive harm. For more informat",
    "price": 11.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_VitaminB12_2MG__V1__120CAPS_175CC_Front1_Square.jpg?v=1768597251",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/nutricost-vitamin-b12-capsules-491349.jpg?v=1768597251",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_VitaminB12_2MG__V1__120CAPS_175CC_SFP_Square.jpg?v=1768597251",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_VitaminB12_2MG__V1__120CAPS_175CC_RecUse_Square.jpg?v=1768597251",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Vitamin_B12_2000MCG_240CAP_Front_Square.jpg?v=1768597251"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "all items"
    ],
    "rating": 4.6,
    "reviewCount": 2542,
    "variants": [
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v1",
        "title": "1000 MCG / 120 Caps",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v2",
        "title": "1000 MCG / 240 Caps",
        "price": 15.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v3",
        "title": "2000 MCG / 120 Caps",
        "price": 13.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v4",
        "title": "2000 MCG / 240 Caps",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v5",
        "title": "5000 MCG / 120 Caps",
        "price": 18.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v6",
        "title": "5000 MCG / 240 Caps",
        "price": 25.97,
        "available": true
      },
      {
        "id": "nutricost-vitamin-b12-2000mcg-240-capsules-v7",
        "title": "500 MCG / 240 Caps",
        "price": 15.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-chlorophyll",
    "title": "Nutricost Chlorophyll",
    "slug": "nutricost-chlorophyll",
    "description": "Delivers 50mg of chlorophyll per serving\nIncludes 30 softgels per bottle — a convenient 2-month supply\nChlorophyll is a plant pigment that helps maintain overall wellness and supports a healthy lifes",
    "longDescription": "Delivers 50mg of chlorophyll per serving\nIncludes 30 softgels per bottle — a convenient 2-month supply\nChlorophyll is a plant pigment that helps maintain overall wellness and supports a healthy lifestyle\nGluten-free formula and third-party tested for purity and quality\nManufactured in an NSF Certified, GMP Compliant, FDA Registered Facility",
    "price": 11.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Chlorophyll_50MG_30SFG_100CC_Front_Square_09b2a854-9e3c-428e-ba96-342f37d64000.jpg?v=1765585342",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Chlorophyll_50MG_30SFG_100CC_SFP_Square_8c410ea1-c14c-487a-9540-34e925e93702.jpg?v=1765585342",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Chlorophyll_50MG_30SFG_100CC_RecUse_Square_ac116d00-3406-4f25-b24f-f95df1c034b6.jpg?v=1765585342",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Chlorophyll_50MG_60SFG_100CC_Front1_Square.jpg?v=1765585585",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Chlorophyll_50MG_60SFG_100CC_SFP_Square.jpg?v=1765585585"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "all items"
    ],
    "rating": 4.7,
    "reviewCount": 317,
    "variants": [
      {
        "id": "nutricost-chlorophyll-v1",
        "title": "50 mg 30 softgels",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-chlorophyll-v2",
        "title": "50 mg 60 softgels",
        "price": 14.97,
        "available": true
      },
      {
        "id": "nutricost-chlorophyll-v3",
        "title": "100 mg 60 softgels",
        "price": 14.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-whey-protein-isolate-powder-5-lbs",
    "title": "Nutricost Whey Protein Isolate Powder",
    "slug": "nutricost-whey-protein-isolate-powder-5-lbs",
    "description": "2 or 5 Pounds of Whey Protein Isolate\nOnly The Best, High Quality Isolate\n30 Grams of Protein Per Serving\nServing Size: 1 Scoop (Included)\nMade in a GMP Compliant, FDA Registered Facility\n\nSpecific W",
    "longDescription": "2 or 5 Pounds of Whey Protein Isolate\nOnly The Best, High Quality Isolate\n30 Grams of Protein Per Serving\nServing Size: 1 Scoop (Included)\nMade in a GMP Compliant, FDA Registered Facility\n\nSpecific Warning for Whey Protein Isolate Unflavored (5 LB) Chocolate (5 LB), Chocolate Peanut Butter (2 LB, 5 LB), Vanilla (5 LB), Cookies and Cream (5 LB), Mocha (2 LB), Churro (2 LB).\n⚠️WARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to",
    "price": 65.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPI_Chocolate_2LB_2750CC_Front_Square.jpg?v=1754598088",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPI_Chocolate_2LB_2750CC_SFP_Square.jpg?v=1754598088",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPI_Chocolate_2LB_2750CC_RecUse_Square.jpg?v=1754598088",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPI_MilkChocolate_5LBS_Front_1.jpg?v=1754598099",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_WPI_MilkChocolate_5LBS_SFP_square_1.jpg?v=1754598099"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items",
      "best seller",
      "Els PW 13877"
    ],
    "rating": 4.9,
    "reviewCount": 2345,
    "variants": [
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v1",
        "title": "Chocolate / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v2",
        "title": "Chocolate / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v3",
        "title": "Unflavored / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v4",
        "title": "Unflavored / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v5",
        "title": "Mocha / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v6",
        "title": "Mocha / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v7",
        "title": "Salted Caramel / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v8",
        "title": "Salted Caramel / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v9",
        "title": "Strawberry Milkshake / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v10",
        "title": "Strawberry Milkshake / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v11",
        "title": "Vanilla / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v12",
        "title": "Vanilla / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v13",
        "title": "Chocolate Peanut Butter / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v14",
        "title": "Chocolate Peanut Butter / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v15",
        "title": "Cake Batter / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v16",
        "title": "Strawberry Acai / 2 lbs",
        "price": 65.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v17",
        "title": "Cookies and Cream / 2 lbs",
        "price": 65.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v18",
        "title": "Cookies and Cream / 5 lbs",
        "price": 137.97,
        "available": true
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v19",
        "title": "Churro / 2 lbs",
        "price": 65.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v20",
        "title": "Strawberry Banana / 2 lbs",
        "price": 65.97,
        "available": false
      },
      {
        "id": "nutricost-whey-protein-isolate-powder-5-lbs-v21",
        "title": "Pumpkin Spice / 5 lbs",
        "price": 137.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-clear-whey-protein-isolate-offer",
    "title": "Nutricost Clear Whey Protein Isolate [OFFER]",
    "slug": "nutricost-clear-whey-protein-isolate-offer",
    "description": "Enjoy a refreshing flavor\n\nEach serving provides 20 grams of protein\nContains zero added sugar and mixes easily with water\nEach bottle contains 1 pound of whey protein isolate\nManufactured in a NSF",
    "longDescription": "Enjoy a refreshing flavor\n\nEach serving provides 20 grams of protein\nContains zero added sugar and mixes easily with water\nEach bottle contains 1 pound of whey protein isolate\nManufactured in a NSF Certified, GMP-compliant facility \n\n1 Nutricost Shaker Bottle (Available for first Subscription order only) \nSpecific warning for Electric Grape and Blue Razz Pop. \n ⚠️WARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to cause birth",
    "price": 38.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_Front_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_SFP_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_TropicalPunch_1LB_1500CC_RecUse_Square.jpg?v=1765837990",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_ConcordGrape_1LB_1500CC_Front_Square.jpg?v=1765838230",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_ClearWPI_ConcordGrape_1LB_1500CC_SFP_Square.jpg?v=1765838230"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.9,
    "reviewCount": 2503,
    "variants": [
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v1",
        "title": "Tropical Punch",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v2",
        "title": "Concord Grape",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v3",
        "title": "Berry Blast",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v4",
        "title": "Strawberry Banana",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v5",
        "title": "Electric Grape",
        "price": 38.97,
        "available": true
      },
      {
        "id": "nutricost-clear-whey-protein-isolate-offer-v6",
        "title": "Blue Razz Pop",
        "price": 38.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pre-a",
    "title": "Nutricost Pre-Workout Complex",
    "slug": "pre-a",
    "description": "Dynamic Flavors: Choose from three tantalizing flavors - blue raspberry, peach mango, and fruit punch - to transform your pre-workout routine into a delicious experience that excites your taste buds",
    "longDescription": "Dynamic Flavors: Choose from three tantalizing flavors - blue raspberry, peach mango, and fruit punch - to transform your pre-workout routine into a delicious experience that excites your taste buds and prepares your body for action.\nPotent Energy Boost: Each serving packs a punch with 200 mg of caffeine, providing a surge of energy to fuel your workouts and keep you at the top of your game. Say goodbye to fatigue and hello to sustained vitality.\nPerformance-Optimizing Ingredients: Formulated w",
    "price": 24.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-APeachMango_60SERV_46OZ_Front_Square.jpg?v=1773070808",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-APeachMango_60SERV_46OZ_SFP_Square.jpg?v=1773070808",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_PRE-APeachMango_60SERV_46OZ_RecUse_Square.jpg?v=1773070808",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/nutricost-pre-workout-complex-358164.jpg?v=1773070808",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/nutricost-pre-workout-complex-228328.jpg?v=1773070808"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.7,
    "reviewCount": 661,
    "variants": [
      {
        "id": "pre-a-v1",
        "title": "Blue Raspberry / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v2",
        "title": "Blue Raspberry / 60 Servings",
        "price": 35.97,
        "available": true
      },
      {
        "id": "pre-a-v3",
        "title": "Fruit Punch / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v4",
        "title": "Fruit Punch / 60 Servings",
        "price": 45.95,
        "available": false
      },
      {
        "id": "pre-a-v5",
        "title": "Peach Mango / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v6",
        "title": "Peach Mango / 60 Servings",
        "price": 35.97,
        "available": true
      },
      {
        "id": "pre-a-v7",
        "title": "Strawberry Margarita / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v8",
        "title": "Watermelon Candy / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v9",
        "title": "Cotton Candy / 30 Servings",
        "price": 24.97,
        "available": true
      },
      {
        "id": "pre-a-v10",
        "title": "Strawberry Kiwi / 30 Servings",
        "price": 24.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-turmerics-95-curcyminoids-500mg-120-capsules",
    "title": "Nutricost Turmeric Capsules",
    "slug": "nutricost-turmerics-95-curcyminoids-500mg-120-capsules",
    "description": "Turmeric 2300mg Per Serving (40 Servings Per Bottle)\nWith BioPerine For Improved Absorption and Uses 95% Curcuminoids Turmeric\n120 \"Veggie\" Capsules Per Bottle (40 Servings)\nHigh Quality, Non-GMO, Gl",
    "longDescription": "Turmeric 2300mg Per Serving (40 Servings Per Bottle)\nWith BioPerine For Improved Absorption and Uses 95% Curcuminoids Turmeric\n120 \"Veggie\" Capsules Per Bottle (40 Servings)\nHigh Quality, Non-GMO, Gluten Free, Soy Free, Potent Turmeric Curcumin Pills\n\nMade in a GMP Compliant, FDA Registered Facility\n\n\nTurmeric (120 CAPS) Specific Warning.\n⚠️\nWARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to cause birth defects or other repro",
    "price": 16.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Turmeric_766MGX3_120CAP_275CC_Front_Square_1.jpg?v=1775843234",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Turmeric_766MGX3_120CAP_275CC_SFP_Square_2.jpg?v=1775843234",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Turmeric_766MGX3_120CAP_275CC_RecUse_Square_1.jpg?v=1775843234",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Turmeric_766MGX3_90CAP_225CC_Front_Square_5ac6232d-5dfb-493e-aa7e-52f141f17cc4.jpg?v=1779829315",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Turmeric_766MGX3_90CAP_225CC_SFP_Square_d4d7fd05-efbc-4ff6-a9cc-8a8d8a6a020c.jpg?v=1779829318"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "all items"
    ],
    "rating": 4.5,
    "reviewCount": 918,
    "variants": [
      {
        "id": "nutricost-turmerics-95-curcyminoids-500mg-120-capsules-v1",
        "title": "120 Caps",
        "price": 16.97,
        "available": true
      },
      {
        "id": "nutricost-turmerics-95-curcyminoids-500mg-120-capsules-v2",
        "title": "90 Caps",
        "price": 11.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-organic-spirulina-chlorella",
    "title": "Nutricost Organic Spirulina + Chlorella",
    "slug": "nutricost-organic-spirulina-chlorella",
    "description": "360 tablets per bottle, providing a full 2-month supply\nEach serving delivers 1,500mg of organic spirulina and 1,500mg of organic chlorella\nCertified USDA Organic and CCOF Organic\nGMO-free, gluten-fr",
    "longDescription": "360 tablets per bottle, providing a full 2-month supply\nEach serving delivers 1,500mg of organic spirulina and 1,500mg of organic chlorella\nCertified USDA Organic and CCOF Organic\nGMO-free, gluten-free, and vegan-friendly\nManufactured in an NSF Certified, GMP Compliant, FDA Registered Facility\n\n  ⚠️WARNING: Consuming this product can expose you to chemicals including lead, which is known to the State of California to cause birth defects or other reproductive harm. For more information, go to ww",
    "price": 27.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicSpirulina_Chlorella_500MGx6_360TAB_300CC_Front_Square.jpg?v=1758925405",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicSpirulina_Chlorella_500MGx6_360TAB_300CC_RecUse_Square.jpg?v=1758925405",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicSpirulina_Chlorella_500MGx6_360TAB_300CC_SFP_Square.jpg?v=1758925405",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Organic_Spirulina_Chlorella_500MGX6_180TAB_175CC_Front_Square_1.jpg?v=1759769542",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_Organic_Spirulina_Chlorella_500MGX6_180TAB_175CC_RecUse_Square.jpg?v=1759769542"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "all items"
    ],
    "rating": 4.5,
    "reviewCount": 2490,
    "variants": [
      {
        "id": "nutricost-organic-spirulina-chlorella-v1",
        "title": "360 TABS",
        "price": 27.97,
        "available": true
      },
      {
        "id": "nutricost-organic-spirulina-chlorella-v2",
        "title": "180 TABS",
        "price": 19.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-creatine-energy-powder",
    "title": "Nutricost Creatine + Energy Powder",
    "slug": "nutricost-creatine-energy-powder",
    "description": "Enjoy the refreshing fruit punch/grape/peach mango/watermelon flavor in every serving.\nEach serving delivers 5,000mg of creatine monohydrate and 350mg of an energy complex.\nThere are 30 servings per",
    "longDescription": "Enjoy the refreshing fruit punch/grape/peach mango/watermelon flavor in every serving.\nEach serving delivers 5,000mg of creatine monohydrate and 350mg of an energy complex.\nThere are 30 servings per container, for a full month of supplementation.\nThis product is made with GMO-free ingredients and is vegan-friendly.\nNutricost Creatine + Energy is manufactured in a GMP-compliant facility and third-party tested for quality.",
    "price": 21.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Energy_FruitPunch_30SERV_20OZ_Front_Square.jpg?v=1768591153",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Energy_FruitPunch_30SERV_20OZ_SFP_Square.jpg?v=1768591153",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Energy_FruitPunch_30SERV_20OZ_RecUse_Square.jpg?v=1768591153",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_EnergyGrape_30SERV_20OZ_Front1_Square_f9c0906f-0dda-4ccb-8d95-cfabcc5da3d3.jpg?v=1768591304",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_EnergyGrape_30SERV_20OZ_SFP_Square_2f283b80-8b77-4157-9308-9b0040189d94.jpg?v=1768591304"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.9,
    "reviewCount": 2449,
    "variants": [
      {
        "id": "nutricost-creatine-energy-powder-v1",
        "title": "Fruit Punch",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-energy-powder-v2",
        "title": "Grape",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-energy-powder-v3",
        "title": "Peach Mango",
        "price": 21.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-energy-powder-v4",
        "title": "Watermelon",
        "price": 21.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-creatine-aminos-powder",
    "title": "Nutricost Creatine + Aminos Powder",
    "slug": "nutricost-creatine-aminos-powder",
    "description": "Enjoy the refreshing Fruit Punch/Grape/Peach Mango/Watermelon flavor in every serving.\nEach serving delivers 5,000mg of creatine monohydrate and 5000mg of a BCAA Amino Acid Blend.\nThere are 30 servin",
    "longDescription": "Enjoy the refreshing Fruit Punch/Grape/Peach Mango/Watermelon flavor in every serving.\nEach serving delivers 5,000mg of creatine monohydrate and 5000mg of a BCAA Amino Acid Blend.\nThere are 30 servings per container, for a full month of supplementation.\nThis product is made with GMO-free ingredients and is Gluten-Free.\nNutricost Creatine + Aminos is manufactured in a GMP-compliant facility and third-party tested for quality.",
    "price": 20.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Aminos_FruitPunch_30SERV_20OZ_Front_Square.jpg?v=1742927609",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Aminos_FruitPunch_30SERV_20OZ_SFP_Square.jpg?v=1742927609",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Aminos_FruitPunch_30SERV_20OZ_RecUse_Square.jpg?v=1742927609",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Aminos_Grape_30SERV_20OZ_Front_Square.jpg?v=1742927624",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_CreatineMonohydrate_Aminos_Grape_30SERV_20OZ_SFP_Square.jpg?v=1742927624"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.8,
    "reviewCount": 1091,
    "variants": [
      {
        "id": "nutricost-creatine-aminos-powder-v1",
        "title": "Peach Mango",
        "price": 20.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-aminos-powder-v2",
        "title": "Fruit Punch",
        "price": 20.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-aminos-powder-v3",
        "title": "Grape",
        "price": 20.97,
        "available": true
      },
      {
        "id": "nutricost-creatine-aminos-powder-v4",
        "title": "Watermelon",
        "price": 20.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-plant-based-food-coloring",
    "title": "Nutricost Plant Based Food Coloring",
    "slug": "nutricost-plant-based-food-coloring",
    "description": "Derived from plants for a plant-based coloring solution.\n\nMade with Organic Turmeric powder for a brilliant yellow hue.\n\n\nMade with Organic Turmeric powder for a brilliant yellow hue.\n\n\nMade with org",
    "longDescription": "Derived from plants for a plant-based coloring solution.\n\nMade with Organic Turmeric powder for a brilliant yellow hue.\n\n\nMade with Organic Turmeric powder for a brilliant yellow hue.\n\n\nMade with organic pink beet root powder for a brilliant pink hue.\n\nMade with Organic Blue Spirulina powder for a vibrant blue color.\nPerfect for food and beverage use.\n30 servings per container for lasting value.\nManufactured in a GMP compliant facility and third-party tested for quality.\n\nSpecific Warning Yello",
    "price": 10.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_COLOR_OrganicBlueSpirulina_30GM_4OZCLEAR_Front_Square.jpg?v=1773070238",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_COLOR_OrganicBlueSpirulina_30GM_4OZCLEAR_SFP_Square.jpg?v=1773070462",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_COLOR_OrganicBlueSpirulina_30GM_4OZCLEAR_RecUse_Square.jpg?v=1773070462",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_COLOR_PurpleSweetPotato_75GM_4OZCLEAR_Front_Square.jpg?v=1773070646",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_COLOR_PurpleSweetPotato_75GM_4OZCLEAR_SFP_Square.jpg?v=1773070662"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "all items"
    ],
    "rating": 4.7,
    "reviewCount": 1566,
    "variants": [
      {
        "id": "nutricost-plant-based-food-coloring-v1",
        "title": "Yellow Turmeric",
        "price": 10.97,
        "available": true
      },
      {
        "id": "nutricost-plant-based-food-coloring-v2",
        "title": "Red Beet Root",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-plant-based-food-coloring-v3",
        "title": "Purple Sweet Potatoe",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-plant-based-food-coloring-v4",
        "title": "Pink Beet Root",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-plant-based-food-coloring-v5",
        "title": "Green Pandan Leaf",
        "price": 11.97,
        "available": true
      },
      {
        "id": "nutricost-plant-based-food-coloring-v6",
        "title": "Blue Spirulina",
        "price": 21.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "soluble-fiber",
    "title": "Nutricost Soluble Fiber",
    "slug": "soluble-fiber",
    "description": "Promotes Digestive Wellness: Our Soluble Fiber Powder is specially formulated to support digestive health and regularity, making it easier than ever to maintain optimal gut function.\nNon-GMO and Thir",
    "longDescription": "Promotes Digestive Wellness: Our Soluble Fiber Powder is specially formulated to support digestive health and regularity, making it easier than ever to maintain optimal gut function.\nNon-GMO and Third-Party Tested: We prioritize quality and purity. Our formula is non-GMO and undergoes rigorous third-party testing to ensure it meets the highest standards of safety.\nGluten-Free Formula: Enjoy peace of mind knowing our Soluble Fiber Powder is completely gluten-free, making it suitable for those wi",
    "price": 20.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_SolubleFiber_UF_30SERV_25OZ_Front1_Square.jpg?v=1742486556",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_SolubleFiber_UF_30SERV_25OZ_SFP_Square.jpg?v=1742486556",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_SolubleFiber_UF_30SERV_25OZ_RecUse_Square.jpg?v=1742486555",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_SolubleFiber_Berry_30SERV_25OZ_Front_Square.jpg?v=1742486563",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_SolubleFiber_Berry_30SERV_25OZ_SFP_Square.jpg?v=1742486563"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "all items"
    ],
    "rating": 4.8,
    "reviewCount": 347,
    "variants": [
      {
        "id": "soluble-fiber-v1",
        "title": "Berry",
        "price": 20.97,
        "available": true
      },
      {
        "id": "soluble-fiber-v2",
        "title": "Unflavored",
        "price": 20.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-glycinate-210mg",
    "title": "Nutricost Magnesium Glycinate 210MG",
    "slug": "magnesium-glycinate-210mg",
    "description": "Great Magnesium Source: Nutricost Magnesium Glycinate Capsules provide a good source of magnesium renowned for its gentler absorption and minimal digestive discomfort.\nOptimal Serving Size: Each serv",
    "longDescription": "Great Magnesium Source: Nutricost Magnesium Glycinate Capsules provide a good source of magnesium renowned for its gentler absorption and minimal digestive discomfort.\nOptimal Serving Size: Each serving consists of three capsules, delivering 210mg of magnesium (from magnesium bisglycinate). This thoughtfully formulated dosage allows for convenient and customizable supplementation based on individual needs.\nMultiple Size Options: Nutricost recognizes the diverse preferences of its customers and",
    "price": 11.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_MagnesiumGlycinate_70MGX3_90CAP_175CC_Front_Sqaure_1.jpg?v=1775839180",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_MagnesiumGlycinate_70MGX3_90CAP_175CC_SFP_Square_1.jpg?v=1775839183",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_MagnesiumGlycinate_70MGX3_90CAP_175CC_RecUse_Square_1.jpg?v=1775839186",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_MagnesiumGlycinate_210MGX3_180CAP_300CC_Front_Square_1.jpg?v=1775839224",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_MagnesiumGlycinate_210MGX3_180CAP_300CC_SFP_Square_1.jpg?v=1775839226"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "all items",
      "supplement"
    ],
    "rating": 4.6,
    "reviewCount": 764,
    "variants": [
      {
        "id": "magnesium-glycinate-210mg-v1",
        "title": "90 Capsules",
        "price": 11.97,
        "available": true
      },
      {
        "id": "magnesium-glycinate-210mg-v2",
        "title": "180 Capsules",
        "price": 16.97,
        "available": true
      },
      {
        "id": "magnesium-glycinate-210mg-v3",
        "title": "360 Capsules",
        "price": 24.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nutricost-bcaa-hydration-variety-pack",
    "title": "Nutricost BCAA+ Hydration Stickpacks",
    "slug": "nutricost-bcaa-hydration-variety-pack",
    "description": "Variety Pack Flavor: Enjoy a refreshing variety pack flavor that makes hydration a tasty experience. Each serving delivers a burst of deliciousness while supporting your active lifestyle.\nConvenient",
    "longDescription": "Variety Pack Flavor: Enjoy a refreshing variety pack flavor that makes hydration a tasty experience. Each serving delivers a burst of deliciousness while supporting your active lifestyle.\nConvenient and Delicious: Comes in a refreshing flavor with 20 servings per container, making it easy to incorporate into your daily routine. Simply mix with water and enjoy.\nGMP Compliant: Produced in a facility that follows Good Manufacturing Practices to ensure the highest quality and safety standards. Trus",
    "price": 26.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA__55OZCLEAR_Variety_Front_square.jpg?v=1735923181",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA__55OZCLEAR_Variety_SFP_square.jpg?v=1735923185",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA__55OZCLEAR_Variety_SuggUse_square.jpg?v=1735923188",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA_Hydration_GreenApple_20SPK_55OZCLEAR_Front_Square.jpg?v=1760724695",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_BCAA_Hydration_GreenApple_20SPK_55OZCLEAR_SFP_Square.jpg?v=1760724695"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.9,
    "reviewCount": 1056,
    "variants": [
      {
        "id": "nutricost-bcaa-hydration-variety-pack-v1",
        "title": "Green Apple",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-hydration-variety-pack-v2",
        "title": "Peach Mango",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-hydration-variety-pack-v3",
        "title": "Raspberry Lemonade",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-hydration-variety-pack-v4",
        "title": "Fruit Punch",
        "price": 26.97,
        "available": true
      },
      {
        "id": "nutricost-bcaa-hydration-variety-pack-v5",
        "title": "Variety",
        "price": 26.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "organic-whey-protein-rb-2-chocolate-pb",
    "title": "Nutricost Organic Whey Protein",
    "slug": "organic-whey-protein-rb-2-chocolate-pb",
    "description": "Chocolate Peanut Butter Flavor: Enjoy the rich and indulgent chocolate peanut butter flavor that makes your protein shake a delightful treat.\n\nDouble Chocolate Flavor: Enjoy the rich double chocolate",
    "longDescription": "Chocolate Peanut Butter Flavor: Enjoy the rich and indulgent chocolate peanut butter flavor that makes your protein shake a delightful treat.\n\nDouble Chocolate Flavor: Enjoy the rich double chocolate flavor that makes your protein shake a delightful treat.\n\nFrench Vanilla Flavor: Enjoy the rich and indulgent French Vanilla flavor that makes your protein shake a delightful treat.\n\nUnflavored: Enjoy your drinks how they are with our unflavored whey protein concentrate.\n\n2 Pounds: Packaged in a co",
    "price": 38.97,
    "images": [
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicWheyProtein__RB2__DoubleChocolate_1LB_2000CC_Front1_Square.jpg?v=1731706871",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicWheyProtein__RB2__DoubleChocolate_1LB_2000CC_RecUse_Square.jpg?v=1731706871",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicWheyProtein__RB2__DoubleChocolate_1LB_2000CC_SFP_Square.jpg?v=1731706871",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicWheyProtein__RB2__UF_1LB_2000CC_Front1_Square.jpg?v=1731706745",
      "https://cdn.shopify.com/s/files/1/0222/4128/0074/files/NTC_OrganicWheyProtein__RB2__UF_1LB_2000CC_RecUse_Square.jpg?v=1731706746"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "all items"
    ],
    "rating": 4.5,
    "reviewCount": 1071,
    "variants": [
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v1",
        "title": "1 LB / Chocolate Peanut Butter",
        "price": 38.97,
        "available": true
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v2",
        "title": "1 LB / Double Chocolate Flavor:",
        "price": 38.97,
        "available": true
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v3",
        "title": "1 LB / French Vanilla",
        "price": 38.97,
        "available": false
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v4",
        "title": "1 LB / Unflavored",
        "price": 36.97,
        "available": false
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v5",
        "title": "2 LB / Chocolate Peanut Butter",
        "price": 60.97,
        "available": true
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v6",
        "title": "2 LB / Double Chocolate Flavor:",
        "price": 60.97,
        "available": true
      },
      {
        "id": "organic-whey-protein-rb-2-chocolate-pb-v7",
        "title": "2 LB / French Vanilla",
        "price": 60.97,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-glycinate-extra-strength",
    "title": "Magnesium Glycinate Extra Strength",
    "slug": "magnesium-glycinate-extra-strength",
    "description": "Magnesium Glycinate is a bioavailable form of magnesium designed to support muscle and nerve function, relaxation, and overall wellness. This gentle form is commonly used as part of a daily routine to",
    "longDescription": "Magnesium Glycinate is a bioavailable form of magnesium designed to support muscle and nerve function, relaxation, and overall wellness. This gentle form is commonly used as part of a daily routine to help maintain healthy magnesium levels.* Double Wood Supplements' Magnesium Glycinate product is manufactured and tested in the USA from Globally Sourced Ingredients. Each bottle contains 90 capsules with 120mg of Magnesium Glycinate per serving.Vegan Safe, Non-GMO, and Gluten Free",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Mag_20Glycinate_20Extra_20Strength_20Front.jpg?v=1778175628",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Magnesium_20Glycinate_20Extra_20Strength_20Supplement_20Facts.jpg?v=1778175628",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/71e_2BtzVWJnL._AC_SL1500.jpg?v=1778175628",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/71cnkL1IBsL._AC_SX679.jpg?v=1778175628",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/71n4nS0ciqL._AC_SL1500.jpg?v=1778175628"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Single",
      "Sleep"
    ],
    "rating": 4.8,
    "reviewCount": 1086,
    "variants": [
      {
        "id": "magnesium-glycinate-extra-strength-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "magnesium-glycinate-extra-strength-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "magnesium-glycinate-extra-strength-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "berberine-with-ceylon-cinnamon-supplement",
    "title": "Berberine with Ceylon Cinnamon Supplement",
    "slug": "berberine-with-ceylon-cinnamon-supplement",
    "description": "When taken together, Ceylon Cinnamon with Berberine may support each others effects which helps support your metabolism and metabolic health.Double Wood's Berberine with Ceylon Cinnamon supplement is",
    "longDescription": "When taken together, Ceylon Cinnamon with Berberine may support each others effects which helps support your metabolism and metabolic health.Double Wood's Berberine with Ceylon Cinnamon supplement is manufactured in the USA from globally sourced ingredients, Gluten Free, Vegan Safe, and Non GMO. Each bottle contains 60 servings (120 capsules) of 500mg Berberine and 200mg Ceylon Cinnamon 10:1 extract (2 gram equivalent of ceylon cinnamon powder).",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Berberine_26CeylonCinnamon_Front.jpg?v=1775597398",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Berberine_26CeylonCinnamon_SuppFacts.jpg?v=1775597398",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Berberine_26CeylonCinnamon_Benefits1.jpg?v=1775597398",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Berberine_26CeylonCinnamon_Benefits2.jpg?v=1775597398",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Berberine_26CeylonCinnamon_ServingSize.jpg?v=1775597398"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Heart & Vessels",
      "Metabolism",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 1321,
    "variants": [
      {
        "id": "berberine-with-ceylon-cinnamon-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "berberine-with-ceylon-cinnamon-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "berberine-with-ceylon-cinnamon-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "chlorophyll-supplement",
    "title": "Chlorophyll Supplement",
    "slug": "chlorophyll-supplement",
    "description": "Double Wood’s Chlorophyll Capsules provide a convenient, tasteless way to support your daily wellness routine. Known for its antioxidant properties, chlorophyll is commonly used to help support natura",
    "longDescription": "Double Wood’s Chlorophyll Capsules provide a convenient, tasteless way to support your daily wellness routine. Known for its antioxidant properties, chlorophyll is commonly used to help support natural detox processes, digestive health, and overall balance. These easy-to-take, vegan-friendly capsules eliminate the mess and strong taste of liquid chlorophyll, making it simple to stay consistent with your supplement routine.Vegetarian Safe. Non-GMO. Gluten-Free.",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_032_Amazon.jpg?v=1774550347",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_20Capsules_20-_20Supplement_20Facts.jpg?v=1774550347",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_20Capsules_20-_20Lifestyle_20Benefit.jpg?v=1774550347",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_20Capsules_20-_20Product_20Benefits.jpg?v=1774550347",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_20Capsules_20-_20Serving_20Image.jpg?v=1774550347"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Single"
    ],
    "rating": 4.6,
    "reviewCount": 493,
    "variants": [
      {
        "id": "chlorophyll-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "chlorophyll-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "chlorophyll-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "beef-organs-supplement",
    "title": "Beef Organs Supplement",
    "slug": "beef-organs-supplement",
    "description": "Ditch your multivitamin and upgrade to real, whole-food nutrition with our Grass-Fed Beef Organ Complex. Each serving delivers 3,000 mg of freeze-dried liver, brain, thymus, spleen, gallbladder, kidne",
    "longDescription": "Ditch your multivitamin and upgrade to real, whole-food nutrition with our Grass-Fed Beef Organ Complex. Each serving delivers 3,000 mg of freeze-dried liver, brain, thymus, spleen, gallbladder, kidney, lung, heart, and pancreas—naturally rich in essential vitamins, minerals, enzymes, and bioavailable nutrients that help support energy, vitality, immune function, and digestive health. Sourced from premium grass-fed cattle and made without fillers or artificial ingredients, this ancestral superfo",
    "price": 80.87,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefOrgans_009_Amazon_20_281_29.jpg?v=1773772975",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GrassFedBeefOrgans-SupplementFacts.jpg?v=1773772975",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GrassFedBeefOrgans-LifestyleBenefit.jpg?v=1773772975",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GrassFedBeefOrgans-ProductBenefits.jpg?v=1773772975",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GrassFedBeefOrgans-ServingImage.jpg?v=1773772975"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Immune Health",
      "Single"
    ],
    "rating": 4.6,
    "reviewCount": 246,
    "variants": [
      {
        "id": "beef-organs-supplement-v1",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      },
      {
        "id": "beef-organs-supplement-v2",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "beef-organs-supplement-v3",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "liposomal-coq10-supplement",
    "title": "Liposomal CoQ10 Supplement",
    "slug": "liposomal-coq10-supplement",
    "description": "CoQ10 (Coenzyme Q10) is a naturally occurring compound found in every cell of the body, where it plays a critical role in energy and antioxidant support. Liposomal CoQ10 delivers 100 mg per serving (6",
    "longDescription": "CoQ10 (Coenzyme Q10) is a naturally occurring compound found in every cell of the body, where it plays a critical role in energy and antioxidant support. Liposomal CoQ10 delivers 100 mg per serving (60 servings per bottle) with advanced liposomal encapsulation technology to help enhance absorption and bioavailability. Double Wood's Liposomal CoQ10 is Encapsulated and Tested for Potency / Safety in the USA from Globally Sourced Ingredients.Gluten Free, Non-GMO, and Vegan Safe",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/001438-001_034_Amazon.jpg?v=1767119025",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LIPOSOMALCOQ10_SuppFacts.jpg?v=1767119025",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/001438-001_043_Amazon.jpg?v=1767119025",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/001438-001_046_Amazon.jpg?v=1767119025",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/001438-001_036_Amazon.jpg?v=1767119025"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Antioxidants",
      "Heart & Vessels"
    ],
    "rating": 4.9,
    "reviewCount": 364,
    "variants": [
      {
        "id": "liposomal-coq10-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "liposomal-coq10-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "liposomal-coq10-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "elderberry-liquid-supplement",
    "title": "Elderberry Liquid Supplement",
    "slug": "elderberry-liquid-supplement",
    "description": "Discover the benefits of organic elderberry with Double Wood’s Organic European Elderberry Syrup. Sourced exclusively from high-quality European elderberries, this formula is designed to help support",
    "longDescription": "Discover the benefits of organic elderberry with Double Wood’s Organic European Elderberry Syrup. Sourced exclusively from high-quality European elderberries, this formula is designed to help support your immune health naturally. Each bottle contains 2 fluid ounces of concentrated elderberry tincture, providing a convenient 60 servings of 200 mg each—a full two-month supply in every bottle. Elderberry is rich in natural antioxidants and may help promote a healthy immune response by supporting ba",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OrganicElderberry_Front.jpg?v=1767120529",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Elderberry_SuppFacts_Image.jpg?v=1767120529",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OrganicElderberry_SuppFacts.jpg?v=1767120529",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OrganicElderberry_Instructions.jpg?v=1767120529",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OrganicElderberry_Dropper.jpg?v=1767120529"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Immune Health",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 785,
    "variants": [
      {
        "id": "elderberry-liquid-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "elderberry-liquid-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "elderberry-liquid-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "prostate-support-supplement-for-mens-health-120-capsules",
    "title": "Prostate Support Supplement",
    "slug": "prostate-support-supplement-for-mens-health-120-capsules",
    "description": "Double Wood's Prostate Support Supplement for Men's Health includes saw palmetto, pumpkin seed oil, and selenium. These ingredients have been clinically studied to support a healthy prostate and healt",
    "longDescription": "Double Wood's Prostate Support Supplement for Men's Health includes saw palmetto, pumpkin seed oil, and selenium. These ingredients have been clinically studied to support a healthy prostate and healthy urination habits. Taking one serving a day for 30 days may help reduce bathroom trips and improve quality of life for those with prostate problems.Each bottle contains 120 capsules (60 servings of our prostate support formula). The product is manufactured in the USA, non-GMO, gluten free, and veg",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ProstateSupport_Image_Front_g9vjgx_d9274b13-bcbe-46f8-bf00-28456e640b2d.png?v=1767120094",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ProstateSupport_SupplementFacts_1123_f3b3qf_cc6e01d8-d0ea-44f8-a193-7d76cd0e94f1.jpg?v=1767120094",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ProstateSupport_Image_TSupplementsFacts_fo9u9d_9c90f427-ec91-4781-8f6b-0ff96f4042dd.png?v=1767120094",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ProstateSupport_Image_ProductInfo_nigp8s_d3189a32-8b12-46e8-8251-c976c83e9f8b.png?v=1767120094",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ProstateSupport_Image_Pills_btwfns_2fc7c6c0-f8de-4d2c-b0d6-4657e55b0da0.png?v=1767120094"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Men's Health",
      "New",
      "Single"
    ],
    "rating": 4.5,
    "reviewCount": 1879,
    "variants": [
      {
        "id": "prostate-support-supplement-for-mens-health-120-capsules-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "prostate-support-supplement-for-mens-health-120-capsules-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "prostate-support-supplement-for-mens-health-120-capsules-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "tongkat-ali-extract",
    "title": "Tongkat Ali Extract Supplement",
    "slug": "tongkat-ali-extract",
    "description": "Tongkat Ali, also known as Eurycoma Longifolia Jack, Malaysian Ginseng, or Longjack, is a herbal supplement traditionally used in Southeast Asian medicine. It is renowned for its potential benefits in",
    "longDescription": "Tongkat Ali, also known as Eurycoma Longifolia Jack, Malaysian Ginseng, or Longjack, is a herbal supplement traditionally used in Southeast Asian medicine. It is renowned for its potential benefits in boosting testosterone levels, enhancing sexual health, improving athletic performance, and reducing stress. There are a few different types of Tongkat commonly known as yellow, red, or black. Ours is the yellow Tongkat which is typically regarded as the most potent. Our product is also an extract o",
    "price": 29.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TongkatAli_Front_k7i2pk_13972d1a-75b1-471a-93d6-206534313cd8.jpg?v=1767121165",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TongkatAli_SupplementFacts_e71ee977-1430-478a-bfa2-96f8974a8c2a.jpg?v=1767121165",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-934763_88b4f883-1aea-42be-9ffe-7062cc06aa3d.jpg?v=1767121165",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-569094_d31dc55f-02f8-4c36-9f3f-3c2d48e7c34a.jpg?v=1767121165",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/tongkat_benefits_1023_ox87kd_9298eb3e-c340-4b15-ad61-e5808b603003.jpg?v=1767121165"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "__ppblock:EU",
      "__ppblock:GB",
      "Active Lifestyle & Fitness",
      "Customer Favorite",
      "Macys"
    ],
    "rating": 4.6,
    "reviewCount": 554,
    "variants": [
      {
        "id": "tongkat-ali-extract-v1",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "tongkat-ali-extract-v2",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      },
      {
        "id": "tongkat-ali-extract-v3",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-glycinate-gummies-supplement",
    "title": "Magnesium Glycinate Gummies Supplement",
    "slug": "magnesium-glycinate-gummies-supplement",
    "description": "Magnesium is an essential mineral your body relies on daily—and even though it’s found in plenty of foods, many people still don’t get enough. That’s where Magnesium Glycinate comes in: it pairs magne",
    "longDescription": "Magnesium is an essential mineral your body relies on daily—and even though it’s found in plenty of foods, many people still don’t get enough. That’s where Magnesium Glycinate comes in: it pairs magnesium with glycine, a calming amino acid often used for sleep support. This combo makes it one of the best forms for supporting relaxation and a good night's rest.Our Magnesium Glycinate Gummies deliver this powerful duo in a tasty, easy-to-enjoy format!Non-GMO, Gluten-Free",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinateGummies_Front.jpg?v=1767119087",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinateGummies_SuppFacts_06032025.jpg?v=1767119087",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinateGummies_benefits1_06032025.jpg?v=1767119087",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinateGummies_benefits2_06032025.jpg?v=1767119087",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinateGummies_ServingSize_06032025.jpg?v=1767119087"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Bone & Joint",
      "Heart & Vessels",
      "Single",
      "Sleep"
    ],
    "rating": 4.9,
    "reviewCount": 2592,
    "variants": [
      {
        "id": "magnesium-glycinate-gummies-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "magnesium-glycinate-gummies-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "magnesium-glycinate-gummies-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "dw-tigermilkmushroom-parent",
    "title": "Tiger Milk Mushroom Supplement",
    "slug": "dw-tigermilkmushroom-parent",
    "description": "The Lignosus Fungi, also called Tiger Milk Mushroom has been traditionally used in Southeast Asian countries for centuries primarily to support respiratory health. Double Wood Supplement's Tiger Milk",
    "longDescription": "The Lignosus Fungi, also called Tiger Milk Mushroom has been traditionally used in Southeast Asian countries for centuries primarily to support respiratory health. Double Wood Supplement's Tiger Milk product contains 120 capsules of 250mg (60 servings of 500mg). It is manufactured in the USA from globally sourced ingredients, is Vegan Safe, Non-GMO, and Gluten free.Non-GMO, Gluten-Free",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TigerMilk_Front.jpg?v=1767119119",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TigerMilk_SupplementFacts_0525.jpg?v=1767119119",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TigerMilk_SuppFacts.jpg?v=1767119119",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TigerMilk_Instructions.jpg?v=1767119119",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TigerMilk_Double.jpg?v=1767119119"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Immune Health",
      "Respiratory Health",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 1838,
    "variants": [
      {
        "id": "dw-tigermilkmushroom-parent-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "dw-tigermilkmushroom-parent-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "dw-tigermilkmushroom-parent-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "glp-1-supplement",
    "title": "GLP-1 Supplement",
    "slug": "glp-1-supplement",
    "description": "GLP-1 (glucagon-like peptide-1) is a hormone that plays a crucial role in regulating blood sugar levels and appetite. After a meal, our bodies recognize the presence of nutrients which triggers the re",
    "longDescription": "GLP-1 (glucagon-like peptide-1) is a hormone that plays a crucial role in regulating blood sugar levels and appetite. After a meal, our bodies recognize the presence of nutrients which triggers the release of GLP-1 which stimulates the release of insulin while suppressing the release of glucagon to keep blood sugar in check. Our GLP-1 capsules are formulated with Eriomin®, a clinically-studied ingredient that harnesses the potential of lemon flavonoids to support healthy GLP-1 functionAcross thr",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GLP-1_Front.jpg?v=1767120558",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GLP-1_SupplementFacts.jpg?v=1767120558",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GLP-1_SuppFacts.jpg?v=1767120558",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GLP-1_Instructions.jpg?v=1767120558",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/GLP-1_Pills.jpg?v=1767120558"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Heart & Vessels",
      "Metabolism",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 1513,
    "variants": [
      {
        "id": "glp-1-supplement-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "glp-1-supplement-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "glp-1-supplement-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "liquid-collagen-supplement",
    "title": "Liquid Collagen Supplement",
    "slug": "liquid-collagen-supplement",
    "description": "Transform your beauty routine with our Premium Liquid Collagen Peptides. Each serving delivers 2,500mg of hydrolyzed collagen peptides plus 30mcg of biotin, working together to support healthy hair, s",
    "longDescription": "Transform your beauty routine with our Premium Liquid Collagen Peptides. Each serving delivers 2,500mg of hydrolyzed collagen peptides plus 30mcg of biotin, working together to support healthy hair, skin, and nails. Our advanced absorption formula is easy to take and quickly utilized by your body, unlike traditional pills or powders. As natural collagen production declines with age, our liquid formula helps replenish and maintain your body's collagen levels. This comprehensive beauty supplement",
    "price": 22.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/000871-001-012_Amazon.jpg?v=1767120569",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiquidCollagen_SuppFacts_06032025.jpg?v=1767120569",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiquidCollagen_benefits1_06032025.jpg?v=1767120569",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiquidCollagen_benefits2_06032025.jpg?v=1767120569",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiquidCollagen_ServingSize_06032025.jpg?v=1767120569"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Hair Skin and Nails",
      "Single"
    ],
    "rating": 4.6,
    "reviewCount": 1912,
    "variants": [
      {
        "id": "liquid-collagen-supplement-v1",
        "title": "Default Title",
        "price": 22.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "turmeric-drops",
    "title": "Turmeric Drops",
    "slug": "turmeric-drops",
    "description": "Double Wood provides a high absorption, organic Turmeric drops supplement that provides 1,180mg of dry herb equivalent per serving. Each bottle contains 2oz of our organic Turmeric complex with Black",
    "longDescription": "Double Wood provides a high absorption, organic Turmeric drops supplement that provides 1,180mg of dry herb equivalent per serving. Each bottle contains 2oz of our organic Turmeric complex with Black Pepper, Ginger, Rosemary, and Sage leaf (60 servings of 1,180mg). Each serving is 1ML or approximately 30 drops.Vegan, Gluten-Free, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurmericDrops_Front_668eb31b-64e7-4db8-8a11-1e52d37f0a38.jpg?v=1767120957",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OrganicTurmeric_SupplementFacts_614f10c2-7150-4097-b8b8-9d3ec55893fd.jpg?v=1767120957",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurmericDrops_SuppFacts_2e3bf89f-297b-4990-b753-b5f3b7414291.jpg?v=1767120957",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurmericDrops_Instructions_3f4110ef-d758-4555-9974-c81843a5973d.jpg?v=1767120957",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurmericDrops_Liquid_eb56f691-d6bf-4d59-8285-df679a515f4a.jpg?v=1767120957"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.5,
    "reviewCount": 2930,
    "variants": [
      {
        "id": "turmeric-drops-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "turmeric-drops-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "turmeric-drops-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "alpha-lipoic-acid",
    "title": "Alpha Lipoic Acid Supplement",
    "slug": "alpha-lipoic-acid",
    "description": "Alpha Lipoic Acid is a naturally occurring fatty acid that acts as a potent antioxidant. Research shows it may help support cardiovascular health and promote nerve health among other health benefits.",
    "longDescription": "Alpha Lipoic Acid is a naturally occurring fatty acid that acts as a potent antioxidant. Research shows it may help support cardiovascular health and promote nerve health among other health benefits. Even though Alpha-lipoic acid is produced by the body in small amounts, supplementing with more has been shown to offer certain health benefits.Gluten-Free, Vegan, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AlphaLipoicAcid_Image_Front_j8yktc.png?v=1767121042",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AlphaLipoicAcid_SuppFacts_06032025_20_281_29.jpg?v=1781636667",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AlphaLipoicAcid_benefits1_06032025.jpg?v=1767121042",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AlphaLipoicAcid_benefits2_06032025.jpg?v=1767121042",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AlphaLipoicAcid_ServingSize_06032025.jpg?v=1767121042"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Antioxidants",
      "Healthy Aging",
      "Heart & Vessels",
      "Mother's Day",
      "New"
    ],
    "rating": 4.7,
    "reviewCount": 1326,
    "variants": [
      {
        "id": "alpha-lipoic-acid-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "alpha-lipoic-acid-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "alpha-lipoic-acid-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "trimethylglycine",
    "title": "TMG Supplement",
    "slug": "trimethylglycine",
    "description": "Trimethylglycine (TMG), or betaine, has garnered attention for its potential health benefits. Studies suggest that supplementing with TMG at doses of 3,000mg may significantly reduce homocysteine leve",
    "longDescription": "Trimethylglycine (TMG), or betaine, has garnered attention for its potential health benefits. Studies suggest that supplementing with TMG at doses of 3,000mg may significantly reduce homocysteine levels by up to 40%, supporting cardiovascular health. Additionally, research indicates that TMG capsules may enhance oxygenation in muscles, promoting increased training volume during weightlifting and exercise, potentially benefiting athletic performance. TMG is also highlighted as an ideal ingredient",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TMG_20-_20Front.jpg?v=1767120652",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TMG_20-_20SuppFacts.jpg?v=1767120652",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TMG_20-_20Benefits_201.jpg?v=1767120652",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TMG_20-_20Benefits_202.jpg?v=1767120652",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TMG_20-_20Serving_20Size.jpg?v=1767120652"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Active Lifestyle & Fitness",
      "Heart & Vessels",
      "New",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 1201,
    "variants": [
      {
        "id": "trimethylglycine-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "trimethylglycine-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "trimethylglycine-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "glucosamine-chondroitin",
    "title": "Glucosamine Chondroitin Supplement",
    "slug": "glucosamine-chondroitin",
    "description": "The combination of Glucosamine in a 1,500mg dose and Chondroitin in a 1,200 dose is commonly taken and has been studied for joint health support. We provide a 3 tablet dose so that users wishing to gi",
    "longDescription": "The combination of Glucosamine in a 1,500mg dose and Chondroitin in a 1,200 dose is commonly taken and has been studied for joint health support. We provide a 3 tablet dose so that users wishing to give the product to their dogs can lower the dose to 500mg and 400mg respectively. The tablets can be crushed or dissolved in liquid for those looking to give the supplement to their pets.Notice: Contains shellfish (shrimp, lobster, and crabs)Gluten-Free, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glucosamine_Image_Front_658rsd.png?v=1767120727",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glucosamine_SupplementFacts_1123_65qoqx.jpg?v=1767120727",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glucosamine_Image_SupplementFacts.jpg?v=1767120727",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glucosamine_Instructions_651a47ef-51ac-4f78-a7e0-1f750258cfe9.jpg?v=1767120727",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glucosamine_Pills_Image_y9z5o5.jpg?v=1767120727"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Bone & Joint",
      "New",
      "Single"
    ],
    "rating": 4.5,
    "reviewCount": 1973,
    "variants": [
      {
        "id": "glucosamine-chondroitin-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "glucosamine-chondroitin-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "glucosamine-chondroitin-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "creatine-monohydrate",
    "title": "Creatine Monohydrate Supplement",
    "slug": "creatine-monohydrate",
    "description": "Creatine (creatina monohidratada en polvo) is the perfect stimulant free preworkout for both women and men. There are over 45 studies which help provide evidence that creatine may improve power output",
    "longDescription": "Creatine (creatina monohidratada en polvo) is the perfect stimulant free preworkout for both women and men. There are over 45 studies which help provide evidence that creatine may improve power output. Research also indicates it may help hydration, muscular endurance, and even cognitive function. Double Wood's creatine capsules are micronized, unflavored, and contain no fillers.Vegan, Gluten-Free, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CreatineCapsules_Front.jpg?v=1767120742",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CreatineMonohydrate_SupplementFacts_1123_z8to1n.jpg?v=1767120742",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CreatineCapsules_SuppFacts.jpg?v=1767120742",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CreatineCapsules_Instructions.jpg?v=1767120742",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CreatineCapsules_Pills.jpg?v=1767120742"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Active Lifestyle & Fitness",
      "Brain Health",
      "New",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 1170,
    "variants": [
      {
        "id": "creatine-monohydrate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "creatine-monohydrate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "creatine-monohydrate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "turkey-tail-mushroom",
    "title": "Turkey Tail Mushroom Supplement",
    "slug": "turkey-tail-mushroom",
    "description": "Turkey Tail Mushroom, also known as Trametes versicolor is a common mushroom native to forests all over the world which are named for their distinctive and colorful appearance have a long history of b",
    "longDescription": "Turkey Tail Mushroom, also known as Trametes versicolor is a common mushroom native to forests all over the world which are named for their distinctive and colorful appearance have a long history of being brewed into medicinal teas.Our Turkey Tail Mushroom supplement is an organic mushroom powder containing a wide variety of the active compounds in Turkey Tail which are known to produce its beneficial effects. Turkey Tail is most known for supporting a healthy immune system, but has also been sh",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurkeyTail_Front_84ctw3_88323a36-c717-41f2-96b8-117b58cfa8f1.jpg?v=1767119970",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TurkeyTail_SupplementFacts_1123_1uqrt0_37f89ac1-ddd6-4a20-be12-df5fea323284.jpg?v=1767119970",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-823830_b118bdf0-3e17-41cb-9cf1-1a6f6b346347.jpg?v=1767119970",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-247284_b066dfcd-7584-48f3-8c16-839cee7b26bb.jpg?v=1767119970",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-259404_586d4f10-ee5c-4c6d-93cd-0eaff07b17e7.jpg?v=1767119970"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "__ppblock:EU",
      "__ppblock:GB",
      "Antioxidants",
      "Brain Health",
      "Gut Health"
    ],
    "rating": 4.7,
    "reviewCount": 1637,
    "variants": [
      {
        "id": "turkey-tail-mushroom-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "turkey-tail-mushroom-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "turkey-tail-mushroom-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nicotinamide-mononucleotide",
    "title": "NMN Supplement",
    "slug": "nicotinamide-mononucleotide",
    "description": "Nicotinamide Mononucleotide (NMN) is a naturally occurring compound that can be found in small amounts in the human body and some foods. NMN is a powerful NAD+ precursor which is designed to boost you",
    "longDescription": "Nicotinamide Mononucleotide (NMN) is a naturally occurring compound that can be found in small amounts in the human body and some foods. NMN is a powerful NAD+ precursor which is designed to boost your overall health and vitality. By enhancing cellular production and mitochondrial functions, NMN promotes healthy aging, cognitive function, and metabolic health. One of the most exciting findings of NMN research is that it may support DNA repair and promote the SIRTUIN genes which are believed to p",
    "price": 48.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NMNCapsules_Front_05acef9e-a9f8-4de5-bf2f-6088b844d809.jpg?v=1767119383",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NMNcapsules_SuppFacts_06032025.jpg?v=1767119383",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NMNcapsules_benefits1_06032025.jpg?v=1767119383",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NMNcapsules_benefits2_06032025.jpg?v=1767119383",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NMNcapsules_ServingSize_06032025.jpg?v=1767119383"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "__ppblock:US",
      "Anti-Aging",
      "Beauty From Within",
      "Hair Skin and Nails",
      "Healthy Aging"
    ],
    "rating": 4.6,
    "reviewCount": 2404,
    "variants": [
      {
        "id": "nicotinamide-mononucleotide-v1",
        "title": "One Bottle",
        "price": 48.95,
        "available": true
      },
      {
        "id": "nicotinamide-mononucleotide-v2",
        "title": "Double Pack",
        "price": 93.01,
        "available": true
      },
      {
        "id": "nicotinamide-mononucleotide-v3",
        "title": "Triple Pack",
        "price": 132.17,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "tudca",
    "title": "TUDCA Supplement",
    "slug": "tudca",
    "description": "TUDCA, short for tauroursodeoxycholic acid, is a water-soluble bile acid naturally produced in small amounts in the body. Historically, TUDCA was associated with traditional Chinese medicine and was o",
    "longDescription": "TUDCA, short for tauroursodeoxycholic acid, is a water-soluble bile acid naturally produced in small amounts in the body. Historically, TUDCA was associated with traditional Chinese medicine and was originally sourced from bear bile.Double Wood’s TUDCA is synthetic and not animal-derived. It is not sourced from bear bile, bull bile, or the bile of any animal.As a supplement, TUDCA is commonly used to support liver health, healthy bile flow, digestion, and cellular stress response. It has also be",
    "price": 27.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TUDCA_Front_2a4ubh_1a6ad146-24d5-499f-a241-7949992bd84c.jpg?v=1767121149",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TUDCA_SuppFacts_06032025..jpg?v=1767121149",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TUDCA_benefits1_06032025..jpg?v=1767121149",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TUDCA_benefits2_06032025..jpg?v=1767121149",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/TUDCA_ServingSize_06032025..jpg?v=1767121149"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Customer Favorite",
      "Eye Health",
      "Liver Health",
      "Macys",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 282,
    "variants": [
      {
        "id": "tudca-v1",
        "title": "One Bottle",
        "price": 27.95,
        "available": true
      },
      {
        "id": "tudca-v2",
        "title": "Double Pack",
        "price": 53.11,
        "available": true
      },
      {
        "id": "tudca-v3",
        "title": "Triple Pack",
        "price": 75.47,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pqq",
    "title": "PQQ (Pyrroloquinoline quinone) Supplement",
    "slug": "pqq",
    "description": "Double Wood’s PQQ provides 20 mg of pyrroloquinoline quinone per capsule to support mitochondrial function, cellular energy, cognitive health, and healthy aging.PQQ supports mitochondrial biogenesis—t",
    "longDescription": "Double Wood’s PQQ provides 20 mg of pyrroloquinoline quinone per capsule to support mitochondrial function, cellular energy, cognitive health, and healthy aging.PQQ supports mitochondrial biogenesis—the process of creating new mitochondria—through pathways involving PGC-1α, a key regulator of mitochondrial production and cellular energy metabolism. Research also suggests that PQQ may support the SIRT1/PGC-1α signaling pathway, which plays an important role in energy regulation and healthy aging.",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/PQQ_Front_5fwxvl_eb2c9749-b3bd-4442-aac9-5e1797f2da8d.jpg?v=1767119984",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/PQQ_SuppFact_40150x-100.jpg?v=1767119984",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-347787_883c5f1b-beee-43bb-82b1-7275e992f7e1.jpg?v=1767119984",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-612617_d977952d-8ac6-4cbf-b83d-11dba5024f05.jpg?v=1767119984",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-353197_8a751233-7795-4f4e-9ff5-cf327f3bc0a0.jpg?v=1767119984"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Brain Health",
      "Healthy Aging",
      "Heart & Vessels",
      "Macys",
      "Memory Support"
    ],
    "rating": 4.4,
    "reviewCount": 1190,
    "variants": [
      {
        "id": "pqq-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "pqq-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "pqq-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "moringa-extract",
    "title": "Moringa Supplement",
    "slug": "moringa-extract",
    "description": "Moringa is a nutrient-rich tree native to South Asia and tropical regions which is an important food source in some parts of the world and has a long history of use in various traditional medicinal pr",
    "longDescription": "Moringa is a nutrient-rich tree native to South Asia and tropical regions which is an important food source in some parts of the world and has a long history of use in various traditional medicinal practices. Moringa is popular as a supplement due to its high levels of vitamins and minerals including Vitamins B, C, K, and Manganese, as well as having potent antioxidant properties. Our Moringa supplement consists of certified organic Moringa leaf powder.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Munuca_Front_j54gpw_1efe8319-b599-41a1-8638-cd30f949be02.jpg?v=1767120205",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Moringa_SuppFact_77a3dd8d-dad4-4cec-813e-7ed705d6329c.jpg?v=1767120205",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Moringa_NewAddress_1uxsp0_7e513922-779e-4137-be1c-3af6a4577498.jpg?v=1767120205",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Moringa_NewBarcode_mxk94a_d5600039-ee46-4e8c-b54a-95ee4ad80723.jpg?v=1767120205",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Moringa_Pills_a5sydu_bcbf54b1-520e-4a89-a305-11815f2ae2eb.jpg?v=1767120205"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Anxiety & Stress",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 2402,
    "variants": [
      {
        "id": "moringa-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "moringa-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "moringa-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "hyaluronic-acid",
    "title": "Hyaluronic Acid Supplement",
    "slug": "hyaluronic-acid",
    "description": "Hyaluronic Acid, also known as hyaluronan, is a natural compound and important constituent of joint fluid which is found in high concentrations in the eyes, skin, and cartilage. Its main role in the b",
    "longDescription": "Hyaluronic Acid, also known as hyaluronan, is a natural compound and important constituent of joint fluid which is found in high concentrations in the eyes, skin, and cartilage. Its main role in the body is to retain water which allows the tissues it's present in to remain well lubricated. Hyaluronic Acid is often taken as a supplement both to support joint health and lubrication as well as to promote skin and hair health.Soy-Free, Gluten-Free, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Hyaluronic_20Acid_Front_7c4e32cf-769e-4035-a45f-21c26ea797d4.jpg?v=1767119479",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/HyaluronicAcid_Supplementfacts_1123_y4at92_28e05aac-6227-4e2b-9510-318b1b8db878.jpg?v=1767119479",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Hyaluronic_20Acid_NewAddress_e4b9c7e2-67aa-4248-80db-3e87f2f9666c.jpg?v=1767119479",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Hyaluronic_20Acid_NewBarcode_da875c68-653c-4424-832d-afd4912a1d38.jpg?v=1767119479",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Hyaluronic_20Acid_Pills_7d8139f9-cfec-4dbf-8c4b-8ac8ef9c38b6.jpg?v=1767119479"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Beauty From Within",
      "Bone & Joint",
      "Hair Skin and Nails",
      "Macys",
      "Mother's Day"
    ],
    "rating": 4.9,
    "reviewCount": 1461,
    "variants": [
      {
        "id": "hyaluronic-acid-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "hyaluronic-acid-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "hyaluronic-acid-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "quercetin",
    "title": "Quercetin Supplement",
    "slug": "quercetin",
    "description": "Quercetin is a heavily researched bioflavonoid which is found naturally in many fruits and vegetables, although levels are highest in apples and onions. Our Quercetin includes 100 mg of Bromelain per",
    "longDescription": "Quercetin is a heavily researched bioflavonoid which is found naturally in many fruits and vegetables, although levels are highest in apples and onions. Our Quercetin includes 100 mg of Bromelain per capsule to help improve Quercetin’s absorption. Quercetin is a potent antioxidant and is believed to help support healthy cholesterol and immune system health. Quercetin has also been shown to be a zinc ionophore, and when taken with Zinc it can help increase intracellular zinc levels. We also have",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Quercetin_Front_rthwjy_f67f1d69-fcbd-4198-bf5f-21c88dddf6cb.jpg?v=1767119896",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Quercetin_SupplementFacts_1123_40150x-100.jpg?v=1767119896",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Quercetin_SuppFacts_d74y4w_75a0196f-e0e6-4593-81c7-565c79670e66.jpg?v=1767119896",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Quercetin_NewBarcode.jpg_20_d27a6fb9-770a-4ffc-8e53-393f37b64569.jpg?v=1767119896",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Quercetin_Pills_84of30_24efc23b-a89c-49fd-b73e-bd58c6a214bd.jpg?v=1767119896"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "__ppblock:JP",
      "Allergy",
      "Antioxidants",
      "Customer Favorite",
      "Immune Health"
    ],
    "rating": 4.8,
    "reviewCount": 1411,
    "variants": [
      {
        "id": "quercetin-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "quercetin-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "quercetin-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "reishi-mushroom-extract",
    "title": "Reishi Mushroom Extract Supplement",
    "slug": "reishi-mushroom-extract",
    "description": "Reishi Mushroom, also known as Ganoderma lucidum, is a mushroom that grows in hot and humid areas throughout Asia and has been a common staple of Eastern medicine for centuries. In more recent years,",
    "longDescription": "Reishi Mushroom, also known as Ganoderma lucidum, is a mushroom that grows in hot and humid areas throughout Asia and has been a common staple of Eastern medicine for centuries. In more recent years, Reishi has become a popular supplement due to its ability to support immune health and to reduce feelings of fatigue. The benefits of Reishi are attributed to numerous beneficial ingredients including triterpenoids, polysaccharides, and peptidoglycans.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Reishi_Front_ehpi2p_f945bcd6-09fd-461a-a8d7-4d8ce3020959.jpg?v=1767120027",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Reishi_SuppFact_40150x-100.jpg?v=1767120027",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-109608_7233142b-10ae-497d-8844-e0817e72f85e.jpg?v=1767120027",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-192607_3631d877-1051-4fe5-a285-46d41e635c31.jpg?v=1767120027",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-749407_c4095928-5c8f-4453-8bf6-1f57b2ca02d6.jpg?v=1767120027"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Brain Health",
      "Immune Health",
      "Macys",
      "Mushroom Supplements"
    ],
    "rating": 4.9,
    "reviewCount": 1230,
    "variants": [
      {
        "id": "reishi-mushroom-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "reishi-mushroom-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "reishi-mushroom-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "zinc-picolinate",
    "title": "Zinc Picolinate Supplement",
    "slug": "zinc-picolinate",
    "description": "Zinc is an essential mineral which is used in countless bodily processes. While large amount of Zinc is not required to prevent deficiency, the body does not store Zinc and so deficiencies can quickly",
    "longDescription": "Zinc is an essential mineral which is used in countless bodily processes. While large amount of Zinc is not required to prevent deficiency, the body does not store Zinc and so deficiencies can quickly form in people who aren’t consistently getting a high enough intake from diet. Zinc alone has very poor bioavailability so it is usually sold in a chelate form with it bonded to another molecule to improve uptake. Our Zinc Picolinate is a chelate of Zinc and Picolinic Acid which is one of the most",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Zinc-picolinate-front-bottle.jpg?v=1778938914",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ZincPicolinate_SupplementFacts_1123_38jz8m_44e408be-3b2b-4e08-b335-5da8afecd2b5.jpg?v=1767120866",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-743036_26793986-7182-4db4-807f-f56010c24a1e.jpg?v=1767120866",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Zinc_Instructions_9v0t3m_dw7la0_9876316f-2ed7-4822-94a3-2ee7b4288543.jpg?v=1767120866",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ZincPicolinate_Double.jpg?v=1779476213"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Allergy",
      "Eye Health",
      "Heart & Vessels",
      "Immune Health",
      "Liver Health"
    ],
    "rating": 4.7,
    "reviewCount": 2216,
    "variants": [
      {
        "id": "zinc-picolinate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "zinc-picolinate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "zinc-picolinate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "resveratrol",
    "title": "Resveratrol Supplement",
    "slug": "resveratrol",
    "description": "Resveratrol is a polyphonic bioflavanoid compound with antioxidant properties most commonly found in grapes and wine, and it is believed to be the main ingredient responsible for some of wine’s health",
    "longDescription": "Resveratrol is a polyphonic bioflavanoid compound with antioxidant properties most commonly found in grapes and wine, and it is believed to be the main ingredient responsible for some of wine’s health benefits. Resveratrol is commonly taken as supplement for a number of benefits including supporting cardiovascular health and longevity. There is some evidence Resveratrol can support cognitive function via increased cerebral blood flow, but more research in this area is needed.Soy-Free, Gluten-Fre",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Resveratrol_Front_cz80hk.jpg?v=1767121212",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Resveratrol_SupplementFacts_1123.jpg?v=1767121212",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-289838.jpg?v=1767121212",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-223395.jpg?v=1767121212",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-798025.jpg?v=1767121212"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anti-Aging",
      "Antioxidants",
      "Beauty From Within",
      "Hair Skin and Nails",
      "Healthy Aging"
    ],
    "rating": 4.5,
    "reviewCount": 1097,
    "variants": [
      {
        "id": "resveratrol-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "resveratrol-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "resveratrol-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "irish-moss-extract",
    "title": "Irish Sea Moss Supplement",
    "slug": "irish-moss-extract",
    "description": "Irish Moss is a highly nutritious plant which contains high levels of Vitamins A, E, F, and K as well as calcium, potassium, sulfur, and iodine. Irish Moss became popular historically during the Irish",
    "longDescription": "Irish Moss is a highly nutritious plant which contains high levels of Vitamins A, E, F, and K as well as calcium, potassium, sulfur, and iodine. Irish Moss became popular historically during the Irish Potato Famine due to its high nutrient density becoming more important than its less than stellar taste as a food, and is now becoming popular again for use in supplements as a nutrient dense superfood.Our Irish Moss Extract is a nutrient dense extract from the moss itself causing a high concentrat",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Irish-Moss-Extract_0005_1_oc8ejf_52bcca16-e3c5-4c82-95a7-0604540e73b2.jpg?v=1767120454",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/IrishSeaMoss_SupplementFacts_1123_y04z5b_65624728-e6be-4040-9e58-db7772f59c52.jpg?v=1767120454",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/IrishSeaMossCapsules_NewAddress_0a6zkj_ae3b580c-0b89-4e24-83bf-a40b7a85626b.jpg?v=1767120454",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/IrishMossCapsules_Barcode_en8c0z_07b6d678-8ef0-4949-93b2-3afb2376bec2.jpg?v=1767120454",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Irish-Moss-Extract_0002_4_p5hs0o_a32e88d7-34f4-4f43-aedc-f92a76adc3f0.jpg?v=1767120454"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 1161,
    "variants": [
      {
        "id": "irish-moss-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "irish-moss-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "irish-moss-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vitamin-d3-k2-liquid-drops",
    "title": "Vitamin D3 + K2 Liquid Drops",
    "slug": "vitamin-d3-k2-liquid-drops",
    "description": "Vitamin D is a fat-soluble essential vitamin synthesized by the skin when it is exposed to direct sunlight. Vitamin D plays a key role in numerous bodily processes including mood, immune system health",
    "longDescription": "Vitamin D is a fat-soluble essential vitamin synthesized by the skin when it is exposed to direct sunlight. Vitamin D plays a key role in numerous bodily processes including mood, immune system health, and bone health. While those who get plenty of sun likely do not need to supplement Vitamin D those who work indoors or don’t spend much time outside are likely to be deficient and can benefit from supplementing.Vitamin K is another of the essential fat-soluble vitamins and supports proper cardiov",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Vitamin-D3_K2-Liquid-Drops_0000_4_30ohb3_e8d5d3ef-0a51-4ea2-b77d-f967bdfd6562.jpg?v=1767121072",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/VitaminD3K2_SupplementFacts_1123_40150x-100.jpg?v=1767121072",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Vitamin-D3_K2-Liquid-Drops_0002_2_f6xt65_17cffe4e-66c1-4d23-b575-adf494859221.jpg?v=1767121072",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-863648_09daf158-fa72-44bb-84db-9b572a4068d7.jpg?v=1767121072",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Vitamin-D3_K2-Liquid-Drops_0001_3_6jx6oo_38a355b7-1e5a-4b39-aac1-1a8ce05a135c.jpg?v=1767121072"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Allergy",
      "Bone & Joint",
      "Hormone Balance",
      "Immune Health",
      "Liver Health"
    ],
    "rating": 5,
    "reviewCount": 264,
    "variants": [
      {
        "id": "vitamin-d3-k2-liquid-drops-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "vitamin-d3-k2-liquid-drops-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "vitamin-d3-k2-liquid-drops-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "n-acetyl-cysteine",
    "title": "N-Acetyl Cysteine (NAC) Supplement",
    "slug": "n-acetyl-cysteine",
    "description": "N-Acetyl Cysteine, commonly known as NAC, is a stable supplemental form of cysteine, an amino acid the body uses to produce glutathione — one of its most important endogenous antioxidants. By supporti",
    "longDescription": "N-Acetyl Cysteine, commonly known as NAC, is a stable supplemental form of cysteine, an amino acid the body uses to produce glutathione — one of its most important endogenous antioxidants. By supporting healthy glutathione levels, NAC helps support antioxidant defense, respiratory wellness, immune function, and natural detoxification pathways.Double Wood’s NAC provides 600 mg per serving in a simple, vegan capsule formula. It is made without soy, gluten, GMOs, dairy, eggs, fish, shellfish, tree",
    "price": 29.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAC_Front_9ile8z_db6c2f79-e38d-4c54-8705-19fc0ae242fa.jpg?v=1767120270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/N-Acetyl-Cysteine_Supplementfacts_1123_40150x-100.jpg?v=1767120270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAC_NewAddress_h1b1en_b86a713c-44d1-4ac7-b92f-293250b69ab1.jpg?v=1767120270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAC_Instructions_frexxu_19777495-d2e3-4a1c-8e7d-6fe71ae524b1.jpg?v=1767120270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAC_Pills_ca0vui.jpg?v=1767120270"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "__ppblock:JP",
      "Allergy",
      "Antioxidants",
      "Brain Health",
      "Liver Health"
    ],
    "rating": 4.6,
    "reviewCount": 885,
    "variants": [
      {
        "id": "n-acetyl-cysteine-v1",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "n-acetyl-cysteine-v2",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      },
      {
        "id": "n-acetyl-cysteine-v3",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "tribulus-terrestris",
    "title": "Tribulus Terrestris Supplement",
    "slug": "tribulus-terrestris",
    "description": "Tribulus Terrestris is an herb with a long history of use in Ayurvedic medicine which has become popular in recent years as a supplement for male health and testosterone support, as well as for cardio",
    "longDescription": "Tribulus Terrestris is an herb with a long history of use in Ayurvedic medicine which has become popular in recent years as a supplement for male health and testosterone support, as well as for cardiovascular health. The main ingredient in Tribulus which contributes to its testosterone and libido support benefits are known as saponins. Double Wood’s Tribulus supplement is one of the most potent on the market and is standardized to 95% saponins. (The average saponin concentration of competing Tri",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Tribulus_Front_u81g3r_828c17b7-1e03-43d4-826b-3a371b56e554.jpg?v=1767120880",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Tribulus_SupplementFacts_1123_hf1xw8_8c5c72a5-341e-4bfc-816e-d47a73373343.jpg?v=1767120880",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-257980_fb3f4cee-af92-4687-a878-7f1f2f936fe6.jpg?v=1767120880",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-901498_fac3b680-b08c-48e6-94e0-dc667aa04134.jpg?v=1767120880",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-186498_75fec02e-1e2f-4f87-8c0b-b74c04ebf028.jpg?v=1767120880"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Active Lifestyle & Fitness",
      "Macys",
      "Men's Health",
      "Sexual Health",
      "Single"
    ],
    "rating": 4.4,
    "reviewCount": 964,
    "variants": [
      {
        "id": "tribulus-terrestris-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "tribulus-terrestris-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "tribulus-terrestris-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "spermidine",
    "title": "Spermidine Supplement",
    "slug": "spermidine",
    "description": "Spermidine is a polyamine molecule essential to cellular metabolism, present in foods like wheat germ, soybeans, aged cheese, and mushrooms — but only in trace amounts. To reach the doses studied in h",
    "longDescription": "Spermidine is a polyamine molecule essential to cellular metabolism, present in foods like wheat germ, soybeans, aged cheese, and mushrooms — but only in trace amounts. To reach the doses studied in human aging research (typically 1.2–6mg per day), most people need a supplement.Double Wood's Spermidine is a single-compound formula: 99% pure spermidine trihydrochloride (3HCL), the water-soluble salt form used in clinical research. Each two-capsule serving delivers 10mg of verified spermidine — in",
    "price": 39.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Spermidine_Front_29razs_c5348b00-8a5e-4b51-b438-7d701e92ae20.jpg?v=1767119940",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Spermidine_SupplementFacts_1123_20copy_4976d249-f593-4a81-b36c-9eba34bba402.jpg?v=1767119940",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-992111_71803c67-89b1-455a-b2de-c4e28f75397e.jpg?v=1767119940",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-360558_8241e02a-debb-450e-804d-60471f5aa03c.jpg?v=1767119940",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-609166_9a62ab23-638f-4759-8887-1b20ae9d9b42.jpg?v=1767119940"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Anti-Aging",
      "Beauty From Within",
      "Brain Health",
      "Hair Skin and Nails",
      "Healthy Aging"
    ],
    "rating": 4.8,
    "reviewCount": 2397,
    "variants": [
      {
        "id": "spermidine-v1",
        "title": "One Bottle",
        "price": 39.95,
        "available": true
      },
      {
        "id": "spermidine-v2",
        "title": "Double Pack",
        "price": 75.91,
        "available": true
      },
      {
        "id": "spermidine-v3",
        "title": "Triple Pack",
        "price": 107.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "turkesterone-10",
    "title": "Turkesterone 10% Supplement",
    "slug": "turkesterone-10",
    "description": "Turkesterone is an extract from the ajuga turkestanica plant which looks similar to thistle and is native to Siberia, Asia, and Eastern Europe. Turkesterone itself is a highly concentrated type of ecd",
    "longDescription": "Turkesterone is an extract from the ajuga turkestanica plant which looks similar to thistle and is native to Siberia, Asia, and Eastern Europe. Turkesterone itself is a highly concentrated type of ecdysterone which is a class of naturally occurring compounds which are similar in effects and chemical structure to androgens but with less potency and much greater safety profiles. In addition to its ability to support male hormones and recovery from resistance training Turkesterone is believed to ha",
    "price": 39.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Turk500_Front_ov179i_a704888d-b909-422b-bcd3-9a888777c54a.jpg?v=1767119955",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Turk500_SupplementFact_0424_nwzp9z_8ef25aff-32a1-43f4-be7a-11ad4fea00dc.jpg?v=1767119955",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-719489_87105844-57de-48a8-a447-f0a1091cf296.jpg?v=1767119955",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-689265_10c2c374-28d9-4e77-b08d-fbe38e3e31a6.jpg?v=1767119955",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-574812_38f0508e-e697-4b75-b470-d95625e70e54.jpg?v=1767119955"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Active Lifestyle & Fitness",
      "Macys",
      "Men's Health",
      "Sexual Health",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 1568,
    "variants": [
      {
        "id": "turkesterone-10-v1",
        "title": "One Bottle",
        "price": 39.95,
        "available": true
      },
      {
        "id": "turkesterone-10-v2",
        "title": "Double Pack",
        "price": 75.91,
        "available": true
      },
      {
        "id": "turkesterone-10-v3",
        "title": "Triple Pack",
        "price": 107.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "serrapeptase",
    "title": "Serrapeptase Supplement",
    "slug": "serrapeptase",
    "description": "Serrapeptase is a proteolytic enzyme produced by silkworms with the main function of dissolving the silkworm’s cocoon. It is most often supplemented to support joint health but has also been found to",
    "longDescription": "Serrapeptase is a proteolytic enzyme produced by silkworms with the main function of dissolving the silkworm’s cocoon. It is most often supplemented to support joint health but has also been found to liquefy mucus and reduce the size of bacterial biofilms. This makes it helpful for reducing phlegm buildup and nasal discharge.Notice: Contains Soy and MilkGluten-Free, Non-GMO, Has Soy",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Serrapeptase_Front_18bz11_704376bd-9127-4dc1-b46f-9cd918f36249.jpg?v=1767120972",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Serrapeptase_20-_20Supp_20Fact.png?v=1777487392",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Serrapeptase_SuppFacts.jpg?v=1783976237",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-499111_36201292-e69a-482e-bc44-ce6983ba17e7.jpg?v=1767120972",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-383394_caaf1830-110b-47d2-9848-671dfbaa9e8f.jpg?v=1767120972"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Allergy",
      "Bone & Joint",
      "Hair Skin and Nails",
      "Macys",
      "Mother's Day"
    ],
    "rating": 5,
    "reviewCount": 1418,
    "variants": [
      {
        "id": "serrapeptase-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "serrapeptase-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "serrapeptase-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "shilajit-resin",
    "title": "Shilajit Resin Supplement",
    "slug": "shilajit-resin",
    "description": "Shilajit is a sticky substance found primarily in rocks of the Himalayas and is believed to have developed over hundreds of years from the slow decomposition of plants. While Shilajit has a long histo",
    "longDescription": "Shilajit is a sticky substance found primarily in rocks of the Himalayas and is believed to have developed over hundreds of years from the slow decomposition of plants. While Shilajit has a long history of use in Ayurvedic medicine, it has only recently become popular in the West as a source of bioactive Fulvic Acid.Double Wood’s Shilajit contains no fillers and is standardized to 20% bioactive Fulvic Acid, which is seen as the main active ingredient. In addition to this, it may contain up to 84",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Shilajit_Front_eg3dpd_e31b205a-86f8-46fe-97ef-1580b5466283.jpg?v=1767121228",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Shilajit_SupplementFacts_1123_tsk284_297b596b-bc38-4fe7-8305-8d7995d26e79.jpg?v=1767121228",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-856185_37c4eb76-b438-4b39-9165-45d489282497.jpg?v=1767121228",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-851399_94d67723-8995-4274-ae29-8804532d7cb4.jpg?v=1767121228",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Shilajit_Pills_uf7b4w_yhdkac_62f1d818-6b0e-46e2-9b9b-8eea934e289e.jpg?v=1767121228"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Focus & Energy",
      "Macys",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 847,
    "variants": [
      {
        "id": "shilajit-resin-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "shilajit-resin-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "shilajit-resin-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nattokinase",
    "title": "Nattokinase Supplement",
    "slug": "nattokinase",
    "description": "Nattokinase is a serine protease enzyme isolated from natto, a traditional Japanese food made from fermented soybeans. Dr. Hiroyuki Sumi discovered it in 1980 while screening clot-degrading compounds.",
    "longDescription": "Nattokinase is a serine protease enzyme isolated from natto, a traditional Japanese food made from fermented soybeans. Dr. Hiroyuki Sumi discovered it in 1980 while screening clot-degrading compounds. Unlike most cardiovascular supplements that work upstream by improving vessel dilation or reducing inflammation, nattokinase works downstream through a process called fibrinolysis. It breaks down fibrin, the protein mesh that holds blood clots together. It also appears to inactivate plasminogen act",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nattokinase_Front_Image_uv8nho_ab43b261-be8a-40de-90a3-e7b078195b22.jpg?v=1767121260",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nattokinase_supplementfacts_New_40150x-100.jpg?v=1767121260",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nattokinase_Silica_Image_3gajvh_17b5ae6e-2d2b-4552-b161-675592066109.jpg?v=1767121260",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nattokinase_Barcode_Image_vnamvx_bfefe0ba-d461-4f83-88d2-96a16726295c.jpg?v=1767121260",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nattokinase_Pills_Image_vlioik_c119c553-cb51-46e0-8b88-330491068fea.jpg?v=1767121260"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Heart & Vessels",
      "Macys",
      "Single",
      "TOP10",
      "YGroup_nattokinase"
    ],
    "rating": 4.7,
    "reviewCount": 2782,
    "variants": [
      {
        "id": "nattokinase-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "nattokinase-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "nattokinase-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "inositol",
    "title": "Inositol Supplement",
    "slug": "inositol",
    "description": "Inositol (specifically myo-inositol) is a stereoisomer known as a pseudovitamin for its close relation to B-complex vitamins without having the same physiologic action as actual B vitamins. Though it",
    "longDescription": "Inositol (specifically myo-inositol) is a stereoisomer known as a pseudovitamin for its close relation to B-complex vitamins without having the same physiologic action as actual B vitamins. Though it is often referred to as Vitamin B8, inositol is actually a type of sugar which has several important bodily functions such as making up cell membranes, influencing the action of insulin, and helping to regulate neurotransmitter levels. Inositol is naturally found in foods such as fruits, beans, grai",
    "price": 14.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Inositol_Front_Image_zzzyef_7911baf5-a3e7-46c1-a94d-cb78f9093c72.jpg?v=1770136117",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Inositol_SupplementFacts_1123_8flpsl_fdeef50f-5281-40b9-8b9b-5995ca9e8253.jpg?v=1770136117",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/20Inositol_SuppFacts_Image_39c1d429-28e5-4fca-97a8-1f3bd084a0e6.jpg?v=1770136117",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Inositol_Instructions_6885314c-2fcb-40ae-9a52-bc7eef0910cb.jpg?v=1770136117",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Inositol_Pills_Image_77mwjk_ad0268b8-8d98-4e25-bbd5-6f9ee9160353.jpg?v=1770136117"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Hormone Balance",
      "Macys",
      "Mother's Day",
      "Single",
      "Women's Health"
    ],
    "rating": 4.8,
    "reviewCount": 2558,
    "variants": [
      {
        "id": "inositol-v1",
        "title": "One Bottle",
        "price": 14.95,
        "available": true
      },
      {
        "id": "inositol-v2",
        "title": "Double Pack",
        "price": 28.41,
        "available": true
      },
      {
        "id": "inositol-v3",
        "title": "Triple Pack",
        "price": 40.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "sulforaphane",
    "title": "Sulforaphane Supplement",
    "slug": "sulforaphane",
    "description": "Sulforaphane is a natural plant compound commonly found in cruciferous vegetables such as broccoli or cauliflower and is taken as a supplement for cardiovascular and digestive benefits. When found in",
    "longDescription": "Sulforaphane is a natural plant compound commonly found in cruciferous vegetables such as broccoli or cauliflower and is taken as a supplement for cardiovascular and digestive benefits. When found in foods Sulforaphane is in the inactive form known as glucoraphanin. It becomes activated in a chemical reaction when it comes into contact with myrosinase, an enzyme which is released as a defense response in plants when they are damaged.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Sulforaphane_Front_647m5n_bfeb62b1-4001-4b45-a572-f670215baa58.jpg?v=1767119851",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Sulforaphane_SuppFact_6df09043-21e1-497a-9636-bbe615d8e270.jpg?v=1767119851",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-230200_281f0886-9d65-45cb-a6e0-a0bd53b9473a.jpg?v=1767119851",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-701145_319308a1-a517-49bc-bd3b-a6ee61fcc013.jpg?v=1767119851",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-515717_7a95defb-dbfc-4c36-a006-f61ed7ca2654.jpg?v=1767119851"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Allergy",
      "Antioxidants",
      "Gut Health",
      "Heart & Vessels",
      "Macys"
    ],
    "rating": 4.9,
    "reviewCount": 2752,
    "variants": [
      {
        "id": "sulforaphane-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "sulforaphane-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "sulforaphane-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mullein-leaf-extract",
    "title": "Mullein Leaf Extract Supplement",
    "slug": "mullein-leaf-extract",
    "description": "Mullein leaf, or Verbascum thapsus, is an herb with a long history of use in European and Mediterranean herbal traditions for respiratory comfort. Double Wood provides mullein as a concentrated 10:1 e",
    "longDescription": "Mullein leaf, or Verbascum thapsus, is an herb with a long history of use in European and Mediterranean herbal traditions for respiratory comfort. Double Wood provides mullein as a concentrated 10:1 extract, offering a convenient alternative to traditional mullein tea or plain leaf powder.Mullein naturally contains saponins, mucilaginous compounds, flavonoids, phenylethanoids, and iridoids. Saponins are traditionally associated with supporting the body’s natural mucus-clearing processes, while m",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MulleinLeaf_Front_tibnk5_2a596d7c-4ce5-4cbb-a3c6-f4abd80196f2.jpg?v=1767120284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MulleinLeaf_SupplementFacts_1123_40150x-100.jpg?v=1767120284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MulleinLeaf_SuppFacts_fck89h_67434d69-e901-4e5a-af6c-548cb3f09f1e.jpg?v=1767120284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MulleinLeaf_NewBarcode_zeqreg_127c86ee-bbb3-4b37-b36f-9c395decf716.jpg?v=1767120284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MulleinLeaf_Pills_gu4ma2.jpg?v=1767120284"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Allergy",
      "Antioxidants",
      "Immune Health",
      "Macys",
      "Respiratory Health"
    ],
    "rating": 4.7,
    "reviewCount": 683,
    "variants": [
      {
        "id": "mullein-leaf-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "mullein-leaf-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "mullein-leaf-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mushroom-max",
    "title": "Mushroom Max Supplement",
    "slug": "mushroom-max",
    "description": "Double Wood Supplement’s Mushroom Max supplement contains a blend of the ten most popular and effective mushroom supplements and is one of the most complete mushroom supplements on the market. In each",
    "longDescription": "Double Wood Supplement’s Mushroom Max supplement contains a blend of the ten most popular and effective mushroom supplements and is one of the most complete mushroom supplements on the market. In each capsule of Mushroom Max you’ll find an even mix of:\nLion’s Mane\nTurkey Tail\nReishi\nCordyceps\nChaga\nShitake\nMaitake\nKing’s Trumpet\nAntrodia Camphorate\nAgaricus Blazei\nThis mix offers benefits in multiple areas including to cognition, immunity, fatigue tolerance, and more as well as providing antioxi",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MushroomMax_Front_4utp9k_853c4b7f-6f4e-4c17-ad69-9867a8062891.jpg?v=1767121341",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MashroomMax_SupplementFact_1123_40150x-100.jpg?v=1767121341",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MushroomMax_NewAddress_xtzm98_6d18a712-9c15-4033-9edc-1e3dea71fda2.jpg?v=1767121341",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MushroomMax_NewBarcode_zdi8ac_4aee6d0b-f20c-469e-a427-f8695af75d1f.jpg?v=1767121341",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MushroomMax_Pills_2x1vj9_62028ade-2856-435e-adef-3caa1c518819.jpg?v=1767121341"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Brain Health",
      "Immune Health",
      "Macys",
      "Mushroom Supplements"
    ],
    "rating": 4.8,
    "reviewCount": 77,
    "variants": [
      {
        "id": "mushroom-max-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "mushroom-max-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "mushroom-max-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nad",
    "title": "NAD+ Supplement",
    "slug": "nad",
    "description": "NAD+ — short for nicotinamide adenine dinucleotide — is a coenzyme found in every living cell and plays an important role in cellular energy metabolism, mitochondrial function, and many fundamental bi",
    "longDescription": "NAD+ — short for nicotinamide adenine dinucleotide — is a coenzyme found in every living cell and plays an important role in cellular energy metabolism, mitochondrial function, and many fundamental biological processes. NAD+ levels naturally decline with age, which is why many people look to NAD+ supplements or NAD+ precursor nutrients to support healthy aging and overall vitality.Double Wood’s NAD+ Supplement provides 500 mg of direct NAD+ per serving and is made with &gt;95% pure NAD+. This ma",
    "price": 39.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Nad_Front_btycz1_481d1d60-69b5-4f2f-b8c0-a63269b9b325.jpg?v=1767120128",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAD_SupplementFacts_1024_cae8635a-7985-4dcc-98aa-50ce687e7f9a.jpg?v=1767120128",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAD_NewAddress_4x23za_b2fce68f-4ce4-43fe-a672-7254351de103.jpg?v=1767120128",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAD_NewBarcode_ljunyr_cbad21bc-c173-4889-8df6-1c734098f1b0.jpg?v=1767120128",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/NAD_Pills_uuxsia_f870ab31-3b74-4acb-b265-84af8bca59bb.jpg?v=1767120128"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Anti-Aging",
      "Healthy Aging",
      "Mother's Day",
      "Single",
      "Trending Now"
    ],
    "rating": 4.4,
    "reviewCount": 2092,
    "variants": [
      {
        "id": "nad-v1",
        "title": "One Bottle",
        "price": 39.95,
        "available": true
      },
      {
        "id": "nad-v2",
        "title": "Double Pack",
        "price": 75.91,
        "available": true
      },
      {
        "id": "nad-v3",
        "title": "Triple Pack",
        "price": 107.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ox-bile-acid-salts",
    "title": "Ox Bile Salt Supplement",
    "slug": "ox-bile-acid-salts",
    "description": "Bile is an important substance with many roles in the body and performs functions such as regulating nutrient metabolism in the liver, regulating lipid and glucose metabolism, eliminating waste, and p",
    "longDescription": "Bile is an important substance with many roles in the body and performs functions such as regulating nutrient metabolism in the liver, regulating lipid and glucose metabolism, eliminating waste, and promoting a healthy gut microbiome. Some health conditions, most notably a loss of gallbladder, prevent the body from producing enough bile to perform these vital functions and so it can be beneficial to supplement bile acids.It's important to choose an ox bile supplement which has high enough levels",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OxBile_Front_cp1liy_74066ce1-8671-433d-bcc6-09025d33c0a8.jpg?v=1767121311",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OxBile_SupplementFacts_1123_40150x-100.jpg?v=1767121311",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OxBile_SuppFacts_4ql5wg_f31156e1-a21c-4c8f-b33d-eb0223bee231.jpg?v=1767121311",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OxBIle_Instructions_frhi8a_b957ad81-a3bf-437c-83b6-738acd130954.jpg?v=1767121311",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/OxBile_Pills_67nc09_a101b6d2-9a6b-44f4-a5ff-934e569c18d7.jpg?v=1767121311"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Immune Health",
      "Liver Health",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 755,
    "variants": [
      {
        "id": "ox-bile-acid-salts-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "ox-bile-acid-salts-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "ox-bile-acid-salts-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "milk-thistle-supplement-organic-milk-thistle-liver-detox-drops-1-fl-oz-30-servings",
    "title": "Milk Thistle Drops",
    "slug": "milk-thistle-supplement-organic-milk-thistle-liver-detox-drops-1-fl-oz-30-servings",
    "description": "Organic Milk Thistle Extract - Double Wood's Milk Thistle Liquid Supplement contains 30 servings of 108mg Organic Milk Thistle Seed Extract per serving with silymarin (total 1FL OZ per bottle).Organic",
    "longDescription": "Organic Milk Thistle Extract - Double Wood's Milk Thistle Liquid Supplement contains 30 servings of 108mg Organic Milk Thistle Seed Extract per serving with silymarin (total 1FL OZ per bottle).Organic, Vegan Safe, Manufactured in the USA, Gluten Free, Non-GMO - Double Wood's Milk Thistle Liquid is organic, vegan safe, manufactured in the USA, Gluten Free, and Non-GMO.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MilkThistle_Image_Front_ccc07u_b3ad5660-9eaa-4ba4-a4aa-42e98e193e8b.png?v=1767120314",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MilkThistle_SupplementFacts_1123_5kgbdx_377f97b9-c7cc-4a1c-836c-12c2eec6642f.jpg?v=1767120314",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MilkThistle_Image_SupplementFacts_ey4f6c_b97af54b-10a0-4317-8292-48da5cfd5858.png?v=1767120314",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MilkThistle_Image_Description_mxfnhq_aa13d0a6-41e4-4cb4-936e-50f969351454.png?v=1767120314",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MilkThistle_Image_BoxLiquid_0whzn7_95fc2be1-f742-408e-9c0f-c87375dba951.png?v=1767120314"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Liver Health",
      "Mother's Day",
      "New",
      "Single"
    ],
    "rating": 4.4,
    "reviewCount": 326,
    "variants": [
      {
        "id": "milk-thistle-supplement-organic-milk-thistle-liver-detox-drops-1-fl-oz-30-servings-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "milk-thistle-supplement-organic-milk-thistle-liver-detox-drops-1-fl-oz-30-servings-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "milk-thistle-supplement-organic-milk-thistle-liver-detox-drops-1-fl-oz-30-servings-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lithium-orotate",
    "title": "Lithium Orotate Supplement",
    "slug": "lithium-orotate",
    "description": "Lithium Orotate, not to be confused with potent prescription “Lithium”, is a mineral which plays an important role in many cognitive processes and is particularly important in stabilizing levels of th",
    "longDescription": "Lithium Orotate, not to be confused with potent prescription “Lithium”, is a mineral which plays an important role in many cognitive processes and is particularly important in stabilizing levels of the neurotransmitter glutamate. Lithium Orotate also has been found to be neuroprotective and to help prevent neuron death from free radical stress. Research has also suggested that Lithium Orotate may help support the brain’s natural detoxification processes and to help protect against Aluminum induc",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lithium_20Orotate_Front_8b50b133-1189-4f04-afe4-95a1a1a48d9e.jpg?v=1767121422",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LithiumOrotate_SupplementFacts_1123_wq2ryg_a2e89982-7451-4108-a22c-1dcd12c0f90f.jpg?v=1767121422",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lithium_20Orotate_SuppFact_b828de74-f78d-48cb-98e0-b1cea1cfb05b.jpg?v=1767121422",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lithium_20Orotate_Instructions_21158886-2217-4bd8-997a-3765cd5bf970.jpg?v=1767121422",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lithium_20Orotate_Pills_b5845fe5-8b72-4265-8495-56be37a1b0dc.jpg?v=1767121422"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Anxiety & Stress",
      "Brain Health",
      "Memory Support",
      "Single",
      "Sleep"
    ],
    "rating": 4.6,
    "reviewCount": 1430,
    "variants": [
      {
        "id": "lithium-orotate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "lithium-orotate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "lithium-orotate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "liposomal-glutathione",
    "title": "Liposomal Glutathione Supplement",
    "slug": "liposomal-glutathione",
    "description": "Glutathione is a very powerful intracellular antioxidant that is naturally produced by the body. It has been shown to support brain health, liver function, and immune system health. After age 45, the",
    "longDescription": "Glutathione is a very powerful intracellular antioxidant that is naturally produced by the body. It has been shown to support brain health, liver function, and immune system health. After age 45, the body begins to produce less and less Glutathione itself so supplementation can be very beneficial in keeping levels up.Most Glutathione supplements have very little bioavailability, as the molecule breaks down rapidly in the stomach after oral ingestion. Liposomal Glutathione uses a phospholipid del",
    "price": 29.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiposomalGlutathione_Front.jpg?v=1767120345",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiposomalGlutathione_SupplementFacts_1123_mg3ne3.jpg?v=1767120345",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiposomalGlutathione_SupFacts.jpg?v=1767120345",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiposomalGlutathione_Instructions.jpg?v=1767120345",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/LiposomalGlutathione_Pills.jpg?v=1767120345"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Liver Health",
      "Macys",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 2999,
    "variants": [
      {
        "id": "liposomal-glutathione-v1",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "liposomal-glutathione-v2",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      },
      {
        "id": "liposomal-glutathione-v3",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lumbrokinase",
    "title": "Lumbrokinase Supplement",
    "slug": "lumbrokinase",
    "description": "Lumbrokinase is a fibrinolytic enzyme extracted from earthworms, with a long history of use in Traditional Chinese Medicine. Lumbrokinase works by breaking down fibrinogen, which is a protein that can",
    "longDescription": "Lumbrokinase is a fibrinolytic enzyme extracted from earthworms, with a long history of use in Traditional Chinese Medicine. Lumbrokinase works by breaking down fibrinogen, which is a protein that can accumulate in blood vessels and inhibit proper circulation. Lumbrokinase also has antithrombotic properties, helping to prevent blood cells from sticking together.Lumbrokinase is becoming a popular supplement for supporting healthy circulation and cardiovascular health. Double Wood’s Lumbrokinase s",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lumbrokinase_Front_1tgl94_b460c9d7-369f-44a1-a8b9-f03b36f86bb1.jpg?v=1767120328",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lumbrokinase_SupplementFacts_1123_mbah34_60580ce4-c23a-4159-9bd5-714329d08018.jpg?v=1767120328",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lumbrokinase_NewAddress_vklywk_1e894457-0bb5-4689-a9d9-99a1f035a424.jpg?v=1767120328",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lumbrokinase_Instructions_zwaqfy_c13f8056-1d2e-4afd-9078-6d93f1e96c66.jpg?v=1767120328",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lumbrokinase_pills_jddu5x_a58ca013-e4ef-4197-a9cb-191ed9ddd057.jpg?v=1767120328"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Heart & Vessels",
      "Macys",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 2036,
    "variants": [
      {
        "id": "lumbrokinase-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "lumbrokinase-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "lumbrokinase-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-glycinate",
    "title": "Magnesium Glycinate Supplement",
    "slug": "magnesium-glycinate",
    "description": "Magnesium is an essential mineral and one of the body’s key electrolytes. While many foods naturally contain magnesium, many people do not get enough from diet alone. Magnesium glycinate, also known a",
    "longDescription": "Magnesium is an essential mineral and one of the body’s key electrolytes. While many foods naturally contain magnesium, many people do not get enough from diet alone. Magnesium glycinate, also known as magnesium bisglycinate, is a form of magnesium made by binding elemental magnesium to glycine, an amino acid often associated with relaxation and sleep support. This makes magnesium glycinate a popular choice for those looking to support relaxation, calmness, and overall sleep quality.NSF INDEPEND",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumGlycinate_180Count_Front.jpg?v=1779216628",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Glycinate_SupplementFacts_24557626-3146-489d-9b06-a1a8424eefd4.jpg?v=1767121290",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-168103_9853f9ba-52f8-400d-9caa-0ef72fc0c798.jpg?v=1767121290",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-662851_cba12d89-44a6-4862-a1dd-c4ff23c631a6.jpg?v=1767121290",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/71Usc6hSTPL._AC_SL1500.jpg?v=1780348429"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Macys",
      "Magnesium Supplements",
      "Single",
      "Sleep"
    ],
    "rating": 4.9,
    "reviewCount": 1645,
    "variants": [
      {
        "id": "magnesium-glycinate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "magnesium-glycinate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "magnesium-glycinate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-citrate",
    "title": "Magnesium Citrate Supplement",
    "slug": "magnesium-citrate",
    "description": "112 mg elemental magnesium per servingFrom 800 mg magnesium citrate (2 capsules)28% Daily Value (men) · 36% Daily Value (women)Magnesium Citrate is the form of magnesium most often recommended for occ",
    "longDescription": "112 mg elemental magnesium per servingFrom 800 mg magnesium citrate (2 capsules)28% Daily Value (men) · 36% Daily Value (women)Magnesium Citrate is the form of magnesium most often recommended for occasional constipation and digestive regularity. It works through an osmotic effect — drawing water into the intestines to soften stool and support natural movement. Magnesium citrate is also standardized to 14% elemental magnesium by weight, giving it an above-average elemental content compared to ot",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-732772_c64bbb4d-a429-49ea-a1de-f178d325936c.jpg?v=1767121275",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Citrate_SuppFact_c038b23d-30fd-417d-a34b-455a8f4de804.jpg?v=1767121275",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-499354_56ad0061-efd1-43a8-a604-1d735d45d2c0.jpg?v=1767121275",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-840503_75f4c416-aef1-471a-b848-b615ba0cc12b.jpg?v=1767121275",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-372967_b303e65f-e36f-4fa3-b413-b433523ca4ae.jpg?v=1767121275"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Anxiety & Stress",
      "Gut Health",
      "Heart & Vessels",
      "Macys",
      "Magnesium Supplements"
    ],
    "rating": 4.8,
    "reviewCount": 446,
    "variants": [
      {
        "id": "magnesium-citrate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "magnesium-citrate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "magnesium-citrate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "luteolin",
    "title": "Luteolin Supplement",
    "slug": "luteolin",
    "description": "Luteolin is a citrus bioflavonoid compound which is commonly found in a variety of edible plants, including citrus fruits, broccoli, carrots, celery, and pepper, as well as some herbs. Luteolin is one",
    "longDescription": "Luteolin is a citrus bioflavonoid compound which is commonly found in a variety of edible plants, including citrus fruits, broccoli, carrots, celery, and pepper, as well as some herbs. Luteolin is one compound believed to provide some of the health benefits of the edible vegetables it is found in. Luteolin in supplements is extracted from a variety of plants and is purified and concentrated to provide more powerful benefits.Our Luteolin is extracted from sophora japonica and is standardized to 9",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Luteolin_0005_1_imoua0_490e7f92-b424-4abb-a98d-7b62ee467288.jpg?v=1767121359",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Luteolin_SupplmentFacts_1123_d641dab9-0433-4efa-9371-310878260944.jpg?v=1781138910",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Luteolin_NewAddress_bonidr_e77f0735-c715-42f3-8439-0f4066237015.jpg?v=1767121359",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Luteolin_0000_6_nu1ttg_c86e488e-a7d3-4132-a74c-ba591cd6cb39.jpg?v=1767121359",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Luteolin_0002_4_vsb8i5_0675f7ac-5bf1-420a-8a56-052f4281adbe.jpg?v=1767121359"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Allergy",
      "Antioxidants",
      "Heart & Vessels",
      "Macys",
      "Respiratory Health"
    ],
    "rating": 4.5,
    "reviewCount": 1840,
    "variants": [
      {
        "id": "luteolin-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "luteolin-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "luteolin-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lactoferrin",
    "title": "Lactoferrin Supplement",
    "slug": "lactoferrin",
    "description": "Double Wood Lactoferrin provides 250 mg of Bioferrin 2000 per serving to support healthy immune function, iron absorption and utilization, beneficial gut bacteria, and ocular surface health.Lactoferri",
    "longDescription": "Double Wood Lactoferrin provides 250 mg of Bioferrin 2000 per serving to support healthy immune function, iron absorption and utilization, beneficial gut bacteria, and ocular surface health.Lactoferrin is an iron-binding glycoprotein naturally found in milk, colostrum, saliva, and tears. It supports immune health through several complementary pathways, including binding free iron, supporting a balanced intestinal environment, and helping regulate normal immune-cell activity.Double Wood uses Biof",
    "price": 26.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lactoferrin_Front_81yc3f.jpg?v=1767120361",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lactoferrin_supplementfacts_1123_u9aqnx.jpg?v=1767120361",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lactoferrin_NewAddress_1iip8u.jpg?v=1767120361",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lactoferrin_Instructions_7tt2da.jpg?v=1767120361",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Lactoferrin_Pills_gem7ju.jpg?v=1767120361"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Antioxidants",
      "Gut Health",
      "Macys",
      "Respiratory Health",
      "Single"
    ],
    "rating": 4.5,
    "reviewCount": 91,
    "variants": [
      {
        "id": "lactoferrin-v1",
        "title": "One Bottle",
        "price": 26.95,
        "available": true
      },
      {
        "id": "lactoferrin-v2",
        "title": "Double Pack",
        "price": 51.21,
        "available": true
      },
      {
        "id": "lactoferrin-v3",
        "title": "Triple Pack",
        "price": 72.77,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "keratin",
    "title": "Keratin Supplement",
    "slug": "keratin",
    "description": "Keratin is a type of protein which makes up large parts of one’s hair, skin, and nails and is also found in smaller amounts in glands and internal organs. Keratin is a protective protein and is more r",
    "longDescription": "Keratin is a type of protein which makes up large parts of one’s hair, skin, and nails and is also found in smaller amounts in glands and internal organs. Keratin is a protective protein and is more resistant to scratches or tearing than other types of proteins the body uses.As one ages natural levels of Keratin fall leading to dry hair, loss, and breakage. Supplementing with Keratin can help your hair stay full and vibrant as one ages, and has been shown to provide similar benefits to nails and",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Keratin_front_at2juc_6c97c46e-70e7-4728-a830-84debdb1ee6a.jpg?v=1769779494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Keratin_SuppFacts_Image.jpg?v=1769779494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Keratin_SuppFacts_kv6m4q_562228a6-8634-42d1-a1b3-7ad8c704c983.jpg?v=1781139110",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Keratin_NewBarcode_275loo_9808f86c-93ae-4671-a8ed-72781037617b.jpg?v=1769779494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Keratin_Pills_brvofu_6a60f60e-6e5d-44ba-b838-d4591fd90e3b.jpg?v=1769779494"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Beauty From Within",
      "Hair Skin and Nails",
      "Healthy Aging",
      "Macys",
      "Mother's Day"
    ],
    "rating": 4.4,
    "reviewCount": 775,
    "variants": [
      {
        "id": "keratin-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "keratin-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "keratin-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "liquid-chlorophyll",
    "title": "Liquid Chlorophyll Supplement",
    "slug": "liquid-chlorophyll",
    "description": "Chlorophyll is well known as the pigment in plants which gives them their green color and plays a key role in the photosynthesis process where plants create energy from sunlight. Less known is that ch",
    "longDescription": "Chlorophyll is well known as the pigment in plants which gives them their green color and plays a key role in the photosynthesis process where plants create energy from sunlight. Less known is that chlorophyll has potent antioxidant properties and contains numerous vitamins and minerals. These properties make it an effective supplement for a variety of health benefits including supporting healthy digestion, immune function, detoxification, as well as having some benefit as a weight loss suppleme",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_Front_Image_p1d4rq.jpg?v=1767120238",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_SuppFacts_06032025.jpg?v=1767120238",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_benefits1_06032025.jpg?v=1767120238",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_benefits2_06032025.jpg?v=1767120238",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chlorophyll_ServingSize_06032025.jpg?v=1767120238"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Gut Health",
      "Hair Skin and Nails",
      "Liver Health",
      "Macys",
      "Mother's Day"
    ],
    "rating": 4.6,
    "reviewCount": 1478,
    "variants": [
      {
        "id": "liquid-chlorophyll-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "liquid-chlorophyll-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "liquid-chlorophyll-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-acetyl-taurate",
    "title": "Magnesium Acetyl-Taurate Supplement",
    "slug": "magnesium-acetyl-taurate",
    "description": "Magnesium is an essential dietary mineral and is the second most common electrolyte in the body. Magnesium deficiencies are common in the western diet and magnesium is one of the most commonly used su",
    "longDescription": "Magnesium is an essential dietary mineral and is the second most common electrolyte in the body. Magnesium deficiencies are common in the western diet and magnesium is one of the most commonly used supplements for this reason. There are many supplemental forms of Magnesium, what makes Magnesium Acetyl-Taurate unique is that research has shown it to be especially helpful for relieving PMS symptoms and supporting healthy mood and stress levels. Magnesium Acetyl-Taurate is also faster absorbed than",
    "price": 49.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumAcetyl-TaurateT_Front_aezyi6.jpg?v=1767120176",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumAcetyl-Taurate_SupplementFacts_1123_emcawp.jpg?v=1767120176",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumAcetyl_SuppFacts_23a59n.jpg?v=1767120176",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumAcetyl_NewBarcode_si1sgn_f9rih0.jpg?v=1767120176",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesimAcetyl_Pills_pvfj38.jpg?v=1767120176"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Macys",
      "Magnesium Supplements",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.4,
    "reviewCount": 2148,
    "variants": [
      {
        "id": "magnesium-acetyl-taurate-v1",
        "title": "One Bottle",
        "price": 49.95,
        "available": true
      },
      {
        "id": "magnesium-acetyl-taurate-v2",
        "title": "Double Pack",
        "price": 94.91,
        "available": true
      },
      {
        "id": "magnesium-acetyl-taurate-v3",
        "title": "Triple Pack",
        "price": 134.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "marshmallow-root",
    "title": "Marshmallow Root Supplement",
    "slug": "marshmallow-root",
    "description": "Marshmallow Root is a perennial herb native to Europe, West Asia, and North Africa. It has traditionally been used as a folk remedy for thousands of years and may support digestive, respiratory, and s",
    "longDescription": "Marshmallow Root is a perennial herb native to Europe, West Asia, and North Africa. It has traditionally been used as a folk remedy for thousands of years and may support digestive, respiratory, and skin health.Double Wood’s Marshmallow Root supplement is not an extract focused on maximizing one compound in Marshmallow Root, but is a whole root powder consisting of dried and powdered roots. This allows the preservation of all of the different beneficial compounds in Marshmallow Root.",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Marshamellow_Front_botgyv.jpg?v=1767121377",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MarshmallowRoot_SupplementFacts_1123_zbj3la.jpg?v=1767121377",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Marshamallow_NewAddress_87kl6i.jpg?v=1767121377",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Marshamallow_NewBarcode_awq1yz.jpg?v=1767121377",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Marshamallow_Pills_xww43q.jpg?v=1767121377"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Beauty From Within",
      "Gut Health",
      "Hair Skin and Nails",
      "Macys",
      "Mother's Day"
    ],
    "rating": 4.9,
    "reviewCount": 872,
    "variants": [
      {
        "id": "marshmallow-root-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "marshmallow-root-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "marshmallow-root-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "monolaurin",
    "title": "Monolaurin Supplement",
    "slug": "monolaurin",
    "description": "Monolaurin is a compound derived from glycerin and lauric acid which is abundant in coconut fat, and is believed to be responsible for some of the health benefits of coconut products. While Monolaurin",
    "longDescription": "Monolaurin is a compound derived from glycerin and lauric acid which is abundant in coconut fat, and is believed to be responsible for some of the health benefits of coconut products. While Monolaurin itself is not found in coconuts, the body converts some of the lauric acid ingested into small amounts of Monolaurin.Monolaurin has been heavily researched for its ability to support immune system health and to support healthy digestion and is commonly supplemented for this purpose. It is not known",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-931861.jpg?v=1767120190",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Monlaurin_SupplementFacts_1123_vtglku.jpg?v=1767120190",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-815805.jpg?v=1767120190",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-973314.jpg?v=1767120190",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-805250.jpg?v=1767120190"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 1738,
    "variants": [
      {
        "id": "monolaurin-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "monolaurin-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "monolaurin-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "korean-panax-ginseng",
    "title": "Korean Panax Ginseng Supplement",
    "slug": "korean-panax-ginseng",
    "description": "Korean Panax Ginseng, also known as “True Ginseng”, is a plant which grows in Eastern Asia and Siberia. It shouldn’t be confused with American or Siberian Ginseng which are similar but haven’t been sh",
    "longDescription": "Korean Panax Ginseng, also known as “True Ginseng”, is a plant which grows in Eastern Asia and Siberia. It shouldn’t be confused with American or Siberian Ginseng which are similar but haven’t been shown to provide all of the benefits of Panax Ginseng.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Koran_20Panax_Front.jpg?v=1767119348",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Korean_20Red_20Panax_20.jpg?v=1767119348",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Korean_NewAddress_Image_csokyb.jpg?v=1767119348",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Korean_Instructions_0la7x6.jpg?v=1767119348",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Koran_20Panax_Pills.jpg?v=1767119348"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Focus & Energy",
      "Macys",
      "Sexual Health",
      "Single"
    ],
    "rating": 4.4,
    "reviewCount": 1232,
    "variants": [
      {
        "id": "korean-panax-ginseng-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "korean-panax-ginseng-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "korean-panax-ginseng-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-malate",
    "title": "Magnesium Malate Supplement",
    "slug": "magnesium-malate",
    "description": "Double Wood Magnesium Malate provides 225 mg of elemental magnesium per serving, bonded to malic acid to support cellular energy production, muscle function, and daily magnesium intake.Malic acid is a",
    "longDescription": "Double Wood Magnesium Malate provides 225 mg of elemental magnesium per serving, bonded to malic acid to support cellular energy production, muscle function, and daily magnesium intake.Malic acid is a naturally occurring compound involved in the Krebs cycle, the metabolic process cells use to produce ATP, the body’s primary source of cellular energy. This makes magnesium malate especially relevant for people looking to support daytime energy, normal muscle function, and physical performance.Unli",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Magnesium-Malate-front-bottle.jpg?v=1778938879",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumMalate_SupplementFacts_1123_h5n5kc_37c9c418-9b23-47d9-8338-8e2077510a79.jpg?v=1767120145",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-787942_a7f19e51-95c2-48a9-bab2-effadd04e232.jpg?v=1767120145",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/product-434284_a857771d-8c75-40ca-b82a-cf14640437d6.jpg?v=1767120145",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumMalate_180_Double.jpg?v=1779476235"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Macys",
      "Magnesium Supplements",
      "Single",
      "Sleep"
    ],
    "rating": 4.7,
    "reviewCount": 275,
    "variants": [
      {
        "id": "magnesium-malate-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "magnesium-malate-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "magnesium-malate-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mimosa-pudica-extract",
    "title": "Mimosa Pudica Seed Supplement",
    "slug": "mimosa-pudica-extract",
    "description": "Mimosa Pudica, also known as the “sensitive plant” or “shy plant” is a perennial flowering plant related to legumes which is unique in that its leaves fold inward and droop when touched before reopeni",
    "longDescription": "Mimosa Pudica, also known as the “sensitive plant” or “shy plant” is a perennial flowering plant related to legumes which is unique in that its leaves fold inward and droop when touched before reopening a few minutes later. The herb has a long history of use in traditional Ayrurvedic medicine for a wide variety of ailments.Mimosa Pudica is commonly used to support digestive, intestinal, and immune system function.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 22.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Mimosa_Front_41j153_90aead17-44e3-491a-bf86-1b34dd8f3f5c.jpg?v=1767120299",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MimosaPudoca_SupplementFacts_1123_klk7r7_a346e1a2-7ce2-4ca5-b3c3-fcad9be09431.jpg?v=1767120299",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Mimosa_NewAddress_fv7zb3_68e96339-9b6c-42e6-a73b-a63bc822b5e2.jpg?v=1767120299",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Mimosa_Instructions_gr2u57_a828a9d0-1d55-4726-85da-f9631be0439d.jpg?v=1767120299",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Mimosa_Pills_pjx6am_ef499e1e-9993-4817-b1ee-8f97254f4b9d.jpg?v=1767120299"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 2883,
    "variants": [
      {
        "id": "mimosa-pudica-extract-v1",
        "title": "One Bottle",
        "price": 22.95,
        "available": true
      },
      {
        "id": "mimosa-pudica-extract-v2",
        "title": "Double Pack",
        "price": 43.61,
        "available": true
      },
      {
        "id": "mimosa-pudica-extract-v3",
        "title": "Triple Pack",
        "price": 61.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-chloride",
    "title": "Magnesium Chloride Supplement",
    "slug": "magnesium-chloride",
    "description": "Magnesium is a vital mineral and a prevalent electrolyte in the body. Despite its presence in various foods, deficiencies in magnesium are widespread in Western diets. Magnesium chloride is a naturall",
    "longDescription": "Magnesium is a vital mineral and a prevalent electrolyte in the body. Despite its presence in various foods, deficiencies in magnesium are widespread in Western diets. Magnesium chloride is a naturally occurring compound composed of two chloride ions and one magnesium ion. Among the different forms of magnesium supplements, magnesium chloride boasts a high average concentration of elemental magnesium, comprising approximately 12% of its weight.Soy-Free, Gluten-Free, Non-GMO",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chloride_Front_ce7eec.jpg?v=1778930312",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumChloride_SuppFacts_06032025.jpg?v=1767120220",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumChloride_benefits1_06032025.jpg?v=1767120220",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumChloride_benefits2_06032025.jpg?v=1767120220",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumChloride_ServingSize_06032025.jpg?v=1767120220"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Active Lifestyle & Fitness",
      "Anxiety & Stress",
      "Customer Favorite",
      "Macys",
      "Magnesium Supplements"
    ],
    "rating": 4.8,
    "reviewCount": 1417,
    "variants": [
      {
        "id": "magnesium-chloride-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "magnesium-chloride-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "magnesium-chloride-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-taurate",
    "title": "Magnesium Taurate Supplement",
    "slug": "magnesium-taurate",
    "description": "Magnesium is an essential mineral, and is one of the most commonly found electrolytes in the body. While many foods are rich in Magnesium, deficiencies are very common in the western diet. Magnesium T",
    "longDescription": "Magnesium is an essential mineral, and is one of the most commonly found electrolytes in the body. While many foods are rich in Magnesium, deficiencies are very common in the western diet. Magnesium Taurate is a chelate of magnesium bonded to the amino acid taurine. Taurine may help support cardiovascular health, so Magnesium Taurate is a good choice for those looking for both a magnesium supplement and a supplement to support a healthy heart.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumTaurateFront_ejfen7_62c634d0-5883-43c4-9cd2-0adfad43ca58.png?v=1767120079",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumTaurate_SupplementFacts_1123_2cqz57_716faf99-28a8-4a0c-aa1c-29bd4df62749.jpg?v=1767120079",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumTaurate_SuppFacts_0f1600ff-347e-4ea2-b930-955a014c7a84.jpg?v=1767120079",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/edit_MagnesiumTaurateInstructions_1800x1800_g5upn6_26ecf1fb-1f96-442f-b72f-80277167eebf.jpg?v=1767120079",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumTaurateCapsules_d6fbcq_032c82f9-f4c3-4dcd-a62d-046fa0a462a4.png?v=1767120079"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Customer Favorite",
      "Heart & Vessels",
      "Macys",
      "Magnesium Supplements"
    ],
    "rating": 4.7,
    "reviewCount": 2097,
    "variants": [
      {
        "id": "magnesium-taurate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "magnesium-taurate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "magnesium-taurate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "magnesium-threonate",
    "title": "Magnesium L-Threonate (Magtein) Supplement",
    "slug": "magnesium-threonate",
    "description": "Magnesium is an essential mineral involved in hundreds of processes throughout the body. While there are many forms of magnesium available, Magnesium L-Threonate is unique because it is designed to su",
    "longDescription": "Magnesium is an essential mineral involved in hundreds of processes throughout the body. While there are many forms of magnesium available, Magnesium L-Threonate is unique because it is designed to support brain magnesium levels. This makes it a strong choice for those looking to support cognitive health, focus, and overall brain function.Each 4-capsule serving provides 2,000 mg of Magtein® Magnesium L-Threonate, yielding 144 mg of elemental magnesium.Soy-Free, Gluten-Free, Non-GMO",
    "price": 30.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Magtein_Front_Bigger_20_281_29.jpg?v=1781273922",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumL-Threonate_SuppFacts_06032025..jpg?v=1767119713",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumL-Threonate_benefits1_06032025.jpg?v=1767119713",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumL-Threonate_benefits2_06032025..jpg?v=1767119713",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/MagnesiumL-Threonate_ServingSize_06032025..jpg?v=1767119713"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Anxiety & Stress",
      "Brain Health",
      "Customer Favorite",
      "Macys",
      "Magnesium Offers"
    ],
    "rating": 4.7,
    "reviewCount": 1525,
    "variants": [
      {
        "id": "magnesium-threonate-v1",
        "title": "One Bottle",
        "price": 30.95,
        "available": true
      },
      {
        "id": "magnesium-threonate-v2",
        "title": "Double Pack",
        "price": 56.95,
        "available": true
      },
      {
        "id": "magnesium-threonate-v3",
        "title": "Triple Pack",
        "price": 82.95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "daily-fruits-and-veggies",
    "title": "Daily Fruit & Veggie Supplement",
    "slug": "daily-fruits-and-veggies",
    "description": "Supercharge your nutrition with Double Wood’s Daily Fruit and Vegetables supplement! This product contains a powdered blend of 23 different vegetables and 26 different fruits, allowing you to get a br",
    "longDescription": "Supercharge your nutrition with Double Wood’s Daily Fruit and Vegetables supplement! This product contains a powdered blend of 23 different vegetables and 26 different fruits, allowing you to get a broad range of nutrition in a convenient capsule form.Vegetables included in Double Wood's Fruit and Vegetable Capsules Supplement include: \nAlfalfa\nArtichoke\nAshitaba\nBarley\nBeet\nBroccoli\nCarrot\nCelery\nChlorella\nDandelion\nGreen Tea\nMilk Thistle\nOrganic Kale\nOrganic Carrot\nOrganic Spinach\nOrganic Beet",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/FruitsandVeggies_Front_Image_92rns2_8ded08e6-4e71-42fa-9154-7f6de0832d04.jpg?v=1767119662",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/FruitsandVeggies_Watermelon_SupplementFacts_0324_0c91ccfd-09d5-42ef-a83c-d19adb9ac77a.jpg?v=1767119662",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/FruitsandVeggies_SuppFact_Image_8g2rhl_70a5d5be-245f-4d39-9bc9-84066b6aa97e.jpg?v=1767119662",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/FruitsandVeggies_Instructions_Image_hxjvad_6e700c2b-142e-4999-a881-a9ab9f43317c.jpg?v=1767119662",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/FruitsandVeggies_Pills_Image_ufwml4_c5a978c5-6aca-4c0c-8fab-73b3447fd1a5.jpg?v=1767119662"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Healthy Aging",
      "Immune Health",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 2727,
    "variants": [
      {
        "id": "daily-fruits-and-veggies-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "daily-fruits-and-veggies-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "daily-fruits-and-veggies-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "grass-fed-beef-liver",
    "title": "Grass Fed Beef Liver Supplement",
    "slug": "grass-fed-beef-liver",
    "description": "Beef Liver is widely regarded as one of the most nutrient dense foods there is, containing high levels of many different vitamins, minerals, and other nutrients yet it is not a popular food to eat due",
    "longDescription": "Beef Liver is widely regarded as one of the most nutrient dense foods there is, containing high levels of many different vitamins, minerals, and other nutrients yet it is not a popular food to eat due to the taste and texture that many people find to be unpleasant. Double Wood solves this issue with our Grass Fed Desiccated Beef Liver capsules. With this daily supplement you can benefit from all the nutrition in beef liver without having to eat it as a meal. Beef Liver capsules make an ideal nat",
    "price": 23.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefLiver_Front_Image_ygmfc1_7ded4844-1b42-46c2-913e-f9da80c6e1c7.jpg?v=1767119773",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefLiver_SupplementFacts_1123_lhbv82_0c6901d7-1d0c-4438-bf3f-ef5119bbaf4a.jpg?v=1767119773",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefLiver_SuppFact_Image_6kq3f4_c5c06f23-8c84-4812-84f1-cda5da09eba9.jpg?v=1767119773",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefLiver_Instructions_Image_p45aqy_09d2e578-456a-461b-9904-3d654f57db55.jpg?v=1767119773",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeefLiver_Pills_Image_f3z7mn_1a98c976-a00d-4e73-9115-e64a9a01fd59.jpg?v=1767119773"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Bone & Joint",
      "Immune Health",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 761,
    "variants": [
      {
        "id": "grass-fed-beef-liver-v1",
        "title": "One Bottle",
        "price": 23.95,
        "available": true
      },
      {
        "id": "grass-fed-beef-liver-v2",
        "title": "Double Pack",
        "price": 45.51,
        "available": true
      },
      {
        "id": "grass-fed-beef-liver-v3",
        "title": "Triple Pack",
        "price": 64.67,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cistanche-extract",
    "title": "Cistanche Extract Supplement",
    "slug": "cistanche-extract",
    "description": "Cistanche Tubulosa, also known as desert ginseng, is a holoparasitic plant which completely lacks chlorophyll and survives by growing on and absorbing nutrients from a host plant. Cictanche Extract ha",
    "longDescription": "Cistanche Tubulosa, also known as desert ginseng, is a holoparasitic plant which completely lacks chlorophyll and survives by growing on and absorbing nutrients from a host plant. Cictanche Extract has a long history of use in traditional Chinese medicine and has recently gained popularity in the west for its beneficial properties to testosterone levels and cognitive function. Cistanche Tubulosa is an especially rich source of echinacosides and acteosides which both support both BDNF and healthy",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cistanche_Fromt_Image_bvbjgx_2aa20802-4416-4d61-a815-13c8f1466bf3.jpg?v=1767120596",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cistanche_SupplementFacts_1123_xovn5z_56de5187-6df4-4b93-9f3a-a907292703aa.jpg?v=1767120596",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cistanche_SuppFact_Image_6lnq7i_d887a740-78ec-40aa-954c-70d68fc45930.jpg?v=1767120596",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cistanche_NewIcon_jcwkqo_f2f30b36-70d9-4efd-b41f-201d72a621de.jpg?v=1767120596",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cistanche_Pills_Image_qdfebq_17c85808-dc2f-44d2-a216-e2f91746e26c.jpg?v=1767120596"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Antioxidants",
      "Bone & Joint",
      "Liver Health",
      "Memory Support",
      "Sexual Health"
    ],
    "rating": 4.7,
    "reviewCount": 2353,
    "variants": [
      {
        "id": "cistanche-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "cistanche-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "cistanche-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "chaga-mushroom",
    "title": "Chaga Mushroom Supplement",
    "slug": "chaga-mushroom",
    "description": "Chaga is a type of fungus which mainly grows on the trunks of birch trees, where it can persist for over 70 years. Chaga has been used medicinally for centuries and more recent research has confirmed",
    "longDescription": "Chaga is a type of fungus which mainly grows on the trunks of birch trees, where it can persist for over 70 years. Chaga has been used medicinally for centuries and more recent research has confirmed a number of benefits when used as a supplement including supporting healthy energy levels, gut health and immune health as well as having antioxidant properties.Chaga can also be seen as a “natural multivitamin” as it is very rich in nutrients including amino acids, vitamin D, copper, zinc, selenium",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CHAGA_0004_2_02d9v3.jpg?v=1767119301",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chaga_SuppFacts_06032025_jpg.jpg?v=1767119301",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chaga_benefits1_06032025_jpg.jpg?v=1767119301",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chaga_benefits2_06032025_jpg.jpg?v=1767119301",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chaga_ServingSize_06032025_jpg.jpg?v=1767119301"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Heart & Vessels",
      "Immune Health",
      "Macys",
      "Mushroom Supplements",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 203,
    "variants": [
      {
        "id": "chaga-mushroom-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "chaga-mushroom-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "chaga-mushroom-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "beta-ecdysterone",
    "title": "Beta Ecdysterone Supplement",
    "slug": "beta-ecdysterone",
    "description": "Beta Ecdysterone is a naturally occurring compound found in plants and insects, which has recently become popular as a supplement for supporting optimal levels of male hormones and post-resistance tra",
    "longDescription": "Beta Ecdysterone is a naturally occurring compound found in plants and insects, which has recently become popular as a supplement for supporting optimal levels of male hormones and post-resistance training recovery. Beta Ecdysterone is a fairly new supplement but the research that has been published so far shows exceptional benefits. One study on Beta Ecdysterone found a 20% increase in protein synthesis via stimulation of the PI3K pathway. Another study found that after 10 weeks of Beta Ecdyste",
    "price": 39.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Beta_20Ecdysterone_Front.jpg?v=1767119270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BetaEcdysterone_SupplementFacts_1123.jpg?v=1767119270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Beta_20Ecdysterone_NewAddress.jpg?v=1767119270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Beta_20Ecdysterone_NewBarcode.jpg?v=1767119270",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Beta_20Ecdysterone_Pills.jpg?v=1767119270"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Active Lifestyle & Fitness",
      "Macys",
      "Men's Health",
      "Sexual Health",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 416,
    "variants": [
      {
        "id": "beta-ecdysterone-v1",
        "title": "One Bottle",
        "price": 39.95,
        "available": true
      },
      {
        "id": "beta-ecdysterone-v2",
        "title": "Double Pack",
        "price": 75.91,
        "available": true
      },
      {
        "id": "beta-ecdysterone-v3",
        "title": "Triple Pack",
        "price": 107.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "fadogia-agrestis",
    "title": "Fadogia Agrestis Supplement",
    "slug": "fadogia-agrestis",
    "description": "Fadogia Agrestis is a short bush native to Eastern Europe and Northern Africa, traditionally used as an aphrodisiac herb. Recently, it has gained popularity as a supplement for supporting testosterone",
    "longDescription": "Fadogia Agrestis is a short bush native to Eastern Europe and Northern Africa, traditionally used as an aphrodisiac herb. Recently, it has gained popularity as a supplement for supporting testosterone levels in men by mimicking luteinizing hormones, signaling the body to produce more testosterone. It is also used by athletes to potentially enhance performance. Fadogia Agrestis contains beneficial compounds such as saponins, anthraquinones, flavonoids, and glycosides that contribute to its effect",
    "price": 29.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fadogia-Agrestis_051_Amazon_oa9lhs_c546b465-94a0-4128-a282-57b5e6ffc640.jpg?v=1767119494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fadogia_SuppFacts_06032025.jpg?v=1767119494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fadogia_benefits1_06032025.jpg?v=1767119494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fadogia_benefits2_06032025.jpg?v=1767119494",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fadogia_ServingSize_06032025.jpg?v=1767119494"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Active Lifestyle & Fitness",
      "Macys",
      "Men's Health",
      "Sexual Health",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 1087,
    "variants": [
      {
        "id": "fadogia-agrestis-v1",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "fadogia-agrestis-v2",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      },
      {
        "id": "fadogia-agrestis-v3",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "boswellia-extract",
    "title": "Boswellia Extract Supplement",
    "slug": "boswellia-extract",
    "description": "Boswellia, also known as Indian frankincense, is an herbal extract obtained from the Boswellia serrata tree. Boswellia has been used for centuries in both Asian and African folk medicines for a variet",
    "longDescription": "Boswellia, also known as Indian frankincense, is an herbal extract obtained from the Boswellia serrata tree. Boswellia has been used for centuries in both Asian and African folk medicines for a variety of purposes. Boswellia Extracts have recently become popular supplements for joint and skin health. Double Wood’s Boswellia is standardized to 65% boswellic acid, which is the active ingredient in Boswellia Extract believed to provide most of its benefits. Typically, the boswellic acid content is",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/0002_81iJySxiHEL._AC_SL1500_v7wt9q.jpg?v=1767121088",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Boswellia_SuppFacts_06032025.jpg?v=1767121088",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Boswellia_benefits1_06032025.jpg?v=1767121088",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Boswellia_benefits2_06032025.jpg?v=1767121088",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Boswellia_ServingSize_06032025.jpg?v=1767121088"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "Bone & Joint",
      "Immune Health",
      "Macys",
      "Single",
      "Workout Supplements"
    ],
    "rating": 4.5,
    "reviewCount": 2561,
    "variants": [
      {
        "id": "boswellia-extract-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "boswellia-extract-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "boswellia-extract-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "apigenin",
    "title": "Apigenin Supplement",
    "slug": "apigenin",
    "description": "Apigenin is a bioflavonoid and antioxidant compound which is found in many different plants and herbs but is especially abundant in chamomile tea. Apigenin is often used as a supplement for its relaxi",
    "longDescription": "Apigenin is a bioflavonoid and antioxidant compound which is found in many different plants and herbs but is especially abundant in chamomile tea. Apigenin is often used as a supplement for its relaxing properties and its ability to support healthy sleep quality and stress levels.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Apigenin_Front.jpg?v=1767119570",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Apigenin_Supplementfacts_1123_x8qoco.jpg?v=1767119570",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Apigenin_NewAddress_7fi0ns.jpg?v=1767119570",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Apigenin_Instructions.jpg?v=1767119570",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Apigenin_Pills_ofdcg5.jpg?v=1767119570"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Allergy",
      "Antioxidants",
      "Anxiety & Stress",
      "Macys",
      "Respiratory Health"
    ],
    "rating": 4.6,
    "reviewCount": 249,
    "variants": [
      {
        "id": "apigenin-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "apigenin-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "apigenin-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "digestive-enzymes",
    "title": "Digestive Enzymes Supplement",
    "slug": "digestive-enzymes",
    "description": "Digestive Enzymes are compounds which help to break down molecules such as fats, proteins, and carbohydrates into smaller particles which can be more easily absorbed by the body. While the body can cr",
    "longDescription": "Digestive Enzymes are compounds which help to break down molecules such as fats, proteins, and carbohydrates into smaller particles which can be more easily absorbed by the body. While the body can create these enzymes itself, if not enough are produced digestive disorders such as lactose intolerance result. For those with digestive issues caused by a lack of enzymes, supplementing them can be very helpful.Our Digestive Enzyme blend contains the following amounts of the most important 10 digesti",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DigestiveEnzymes_Front_961a7947-fe51-42fb-a3eb-67f94af8806f.jpg?v=1767120909",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DigestiveEnzymes_SupplementFacts_1123_feceiz_b499673c-2ff2-4e11-815e-31e8a4175373.jpg?v=1767120909",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DigestiveEnzymes_NewAddress_fdbf5533-99ea-4aef-b360-33b955697075.jpg?v=1767120909",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DigestiveEnzymes_Instructions_e47e4282-f38f-4d49-b47d-be57394adcae.jpg?v=1767120909",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DigestiveEnzymes_Pills.jpg?v=1767120909"
    ],
    "category": "Digestive Health",
    "categorySlug": "digestive",
    "tags": [
      "Gut Health",
      "Macys",
      "Single"
    ],
    "rating": 4.5,
    "reviewCount": 2956,
    "variants": [
      {
        "id": "digestive-enzymes-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "digestive-enzymes-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "digestive-enzymes-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "chromium-picolinate",
    "title": "Chromium Picolinate Supplement",
    "slug": "chromium-picolinate",
    "description": "Chromium is an essential mineral which supports a wide range of bodily processes and is found in small amounts in some foods such as beef and poultry, grains, some fruits, and dairy products. One of C",
    "longDescription": "Chromium is an essential mineral which supports a wide range of bodily processes and is found in small amounts in some foods such as beef and poultry, grains, some fruits, and dairy products. One of Chromium’s main functions in the body is to help support the metabolism of fat, protein, and sugar. Double Wood’s Chromium is in the Picolinate form to allow for high absorption, making our Chromium Picolinate supplement highly bioavailable.Soy-Free, Gluten-Free, Non-GMO, Vegan",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ChromiumPicolinate_Front_t5ynme_2bf57498-b45b-42c5-adc2-a0dd1ec2f210.jpg?v=1767120611",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ChromiumPicolinate_SupplementFacts_1123_5eyaf6_4feeb9b3-04b1-455e-8a5c-736e8ac5875b.jpg?v=1767120611",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chromium_20Picolinate_NewAddress_b8c9d34e-6ba2-4b0c-af5c-3e775c8b10fe.jpg?v=1767120611",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Chromium_20Picolinate_NewBarcode_767bdada-b7b7-444e-943f-6cc527e7949f.jpg?v=1767120611",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ChromiumPicolinate_Pills_58v54w_c1abf63a-22e0-424a-87b2-8843dc413324.jpg?v=1767120611"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Heart & Vessels",
      "Macys",
      "Metabolism",
      "Single"
    ],
    "rating": 4.9,
    "reviewCount": 266,
    "variants": [
      {
        "id": "chromium-picolinate-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "chromium-picolinate-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "chromium-picolinate-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "colloidal-silver",
    "title": "Colloidal Silver Supplement",
    "slug": "colloidal-silver",
    "description": "Colloidal Silver is a solution of microscopic flakes of pure silver suspended in distilled water. Colloidal Silver is most commonly used topically to support skin health but it is also occasionally ta",
    "longDescription": "Colloidal Silver is a solution of microscopic flakes of pure silver suspended in distilled water. Colloidal Silver is most commonly used topically to support skin health but it is also occasionally taken orally as an immune support supplement. Care should be taken if using Colloidal Silver orally as there are significant side effects associated with chronic oral use. If using Colloidal Silver orally we strongly recommend not exceeding the recommended dosage and to take at least 1 week off for ev",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Colloidal-Silver_0007_1_8y6xma_85b492e9-58ef-4e71-b5d2-35895065bdbe.jpg?v=1767120895",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/CllodialSilver_SupplementFacts_1123_12f20b6b-4bbd-4dd0-9037-342bbd68de88.jpg?v=1767120895",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Colloidal-Silver_0004_4_mt4h9k_8409f87c-3457-41ca-bc51-9a78d9953eb8.jpg?v=1767120895",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/ColloidalSilver_NewAddress_npd43c_7a78ec9c-82ac-4af0-b9ba-b8e12d95401e.jpg?v=1767120895",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Colloidal-Silver_0002_6_5go630_303de4b8-240c-4f82-ad13-1c3b1bc0cc52.jpg?v=1767120895"
    ],
    "category": "Heart & Blood Sugar",
    "categorySlug": "heart",
    "tags": [
      "Heart & Vessels",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 5,
    "reviewCount": 2036,
    "variants": [
      {
        "id": "colloidal-silver-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "colloidal-silver-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "colloidal-silver-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "andrographis",
    "title": "Andrographis Supplement",
    "slug": "andrographis",
    "description": "Andrographis, also known as \"the king of bitters\" is an herb with a long history of usage in Ayurveda and Traditional Chinese Medicine. The primary benefit for which Andrographis supplements are used",
    "longDescription": "Andrographis, also known as \"the king of bitters\" is an herb with a long history of usage in Ayurveda and Traditional Chinese Medicine. The primary benefit for which Andrographis supplements are used are to support immune system health and there have been promising clinical trials showing its efficacy in doing so. Double Wood's Andrographis supplement contains a broad spectrum of Andrographis extracts per capsule including extracts standardized to 10% Andrographolides and the AP Bio patented ext",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Andrographis_Front.jpg?v=1767119585",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Andrographis_SupplementFacts_1123_igy3aw.jpg?v=1767119585",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Andrographis_SuppFacts.jpg?v=1767119585",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Andrographis_NewAddress_an29h8.jpg?v=1767119585",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Andrographis_Pills.jpg?v=1767119585"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Antioxidants",
      "Immune Health",
      "Macys",
      "Single"
    ],
    "rating": 5,
    "reviewCount": 1417,
    "variants": [
      {
        "id": "andrographis-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "andrographis-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "andrographis-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "essential-amino-acids",
    "title": "Essential Amino Acid Supplement",
    "slug": "essential-amino-acids",
    "description": "Essential amino acids (EAAs) are the 9 amino acids your body can't make on its own — they have to come from food or supplementation. They're the building blocks of every protein in your body and are d",
    "longDescription": "Essential amino acids (EAAs) are the 9 amino acids your body can't make on its own — they have to come from food or supplementation. They're the building blocks of every protein in your body and are directly involved in muscle protein synthesis, recovery, and the production of hormones and neurotransmitters.Double Wood's EAA capsules deliver all 9 essential amino acids in every serving, including the 3 branched-chain amino acids (BCAAs) — L-Leucine, L-Isoleucine, and L-Valine. Where most EAA pro",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/EssentialAmino_Front_Image_3727d4_43787143-a287-48df-93ef-41e7465734d3.jpg?v=1767119511",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/EssentialAminoAcids_Supplementfacts_1123_jeez9f_02379c1c-f1be-4f12-baa9-a9304d1abf38.jpg?v=1767119511",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/EssentialAmino_SuppFact_Image_k631zd_f48542fd-ecdd-4b75-8253-7664f0b711c5.jpg?v=1767119511",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/EssentialAmino_NewBarcode_Image_y9mwju_e7d64ec3-67b8-481a-aabe-11457cc5cfad.jpg?v=1767119511",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/EssentialAmino_Pills_Image_do83bv_790c17e1-b197-45ec-8592-b0881ad393ac.jpg?v=1767119511"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Active Lifestyle & Fitness",
      "Macys",
      "Men's Health",
      "Single",
      "Workout Supplements"
    ],
    "rating": 4.9,
    "reviewCount": 1922,
    "variants": [
      {
        "id": "essential-amino-acids-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "essential-amino-acids-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "essential-amino-acids-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "fisetin",
    "title": "Fisetin Supplement",
    "slug": "fisetin",
    "description": "Fisetin is a naturally occurring flavonol found in small amounts in foods such as strawberries, apples, and onions. Double Wood sources fisetin from the stems of the smoke tree, Cotinus coggygria, a c",
    "longDescription": "Fisetin is a naturally occurring flavonol found in small amounts in foods such as strawberries, apples, and onions. Double Wood sources fisetin from the stems of the smoke tree, Cotinus coggygria, a concentrated botanical source that makes it possible to provide 100 mg of fisetin per capsule.Fisetin is best known for its antioxidant and senolytic research. Senolytics are compounds being studied for their potential ability to selectively target senescent cells—aging or damaged cells that have sto",
    "price": 22.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fisetin_Front_06366cfa-ae66-4c32-ab1a-8c5b44519fad.jpg?v=1767121500",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fisetin_Supplementfacts_1123_gcpv98_3f2a9232-6a80-4c03-a798-fafb49b42f7e.jpg?v=1767121500",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fisetin_SuppFacts_980246e8-a061-4f3a-b414-a60c797c1fe0.jpg?v=1767121500",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fisetin_Instructions_44d07bde-e490-4555-b495-e6bfeb1fee1b.jpg?v=1767121500",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Fisetin_Pills_7ae1a044-1284-44e9-bd8c-a6f86a589bd8.jpg?v=1767121500"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Anti-Aging",
      "Antioxidants",
      "Healthy Aging",
      "Macys",
      "Memory Support"
    ],
    "rating": 4.7,
    "reviewCount": 2514,
    "variants": [
      {
        "id": "fisetin-v1",
        "title": "One Bottle",
        "price": 22.95,
        "available": true
      },
      {
        "id": "fisetin-v2",
        "title": "Double Pack",
        "price": 43.61,
        "available": true
      },
      {
        "id": "fisetin-v3",
        "title": "Triple Pack",
        "price": 61.97,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "beet-root",
    "title": "Beet Root Supplement",
    "slug": "beet-root",
    "description": "Beets are a popular root vegetable found in many different cuisines around the world and have a high density of vitamins, minerals, and various other plant compounds which have a beneficial impact on",
    "longDescription": "Beets are a popular root vegetable found in many different cuisines around the world and have a high density of vitamins, minerals, and various other plant compounds which have a beneficial impact on health. Of particular interest is the high concentration of nitrates in beets, which are converted into nitric oxide, a molecule which dilates blood vessels thus supporting healthy circulation. Our Beet Root supplement is prepared from powdered beet roots and is mainly used to support cardiovascular",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeetRoot_Front_ebvb7m.jpg?v=1767119554",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeetRoot_SupplementFacts_1123_nviglp.jpg?v=1767119554",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeetRoot_SuppFacts_46a27w.jpg?v=1767119554",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeetRoot_Instructions.jpg?v=1767119554",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/BeetRoot_Pills_ydd0hh.jpg?v=1767119554"
    ],
    "category": "Greens & Superfoods",
    "categorySlug": "greens",
    "tags": [
      "Active Lifestyle & Fitness",
      "Heart & Vessels",
      "Macys",
      "Mother's Day",
      "Single"
    ],
    "rating": 4.8,
    "reviewCount": 468,
    "variants": [
      {
        "id": "beet-root-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "beet-root-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "beet-root-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "acetyl-l-carnitine",
    "title": "Acetyl L-Carnitine (ALCAR) Supplement",
    "slug": "acetyl-l-carnitine",
    "description": "Acetyl L-Carnitine (ALCAR) is an acetylated form of L-Carnitine which is similar to typical L-Carnitine but is able to cross the blood-brain barrier. L-Carnitine is a compound naturally produced by th",
    "longDescription": "Acetyl L-Carnitine (ALCAR) is an acetylated form of L-Carnitine which is similar to typical L-Carnitine but is able to cross the blood-brain barrier. L-Carnitine is a compound naturally produced by the body which plays a key role in the mitochondrial oxidation of long-chain fatty acids.When taken as a supplement, ALCAR supports exercise endurance and stamina, particularly for resistance training. Since ALCAR can cross the blood brain barrier, unlike the non-acetylated L-Carnitine it supports cog",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alcar_Front.jpg?v=1767119677",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AcetylL-Carnitine_SuppFacts_06032025.jpg?v=1767119677",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AcetylL-Carnitine_benefits1_06032025.jpg?v=1767119677",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AcetylL-Carnitine_benefits2_06032025.jpg?v=1767119677",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/AcetylL-Carnitine_ServingSize_06032025.jpg?v=1767119677"
    ],
    "category": "Fitness & Performance",
    "categorySlug": "fitness",
    "tags": [
      "Active Lifestyle & Fitness",
      "Brain Health",
      "Focus & Energy",
      "Macys",
      "Single"
    ],
    "rating": 4.7,
    "reviewCount": 865,
    "variants": [
      {
        "id": "acetyl-l-carnitine-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "acetyl-l-carnitine-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "acetyl-l-carnitine-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "bacopa-monnieri-extract",
    "title": "Bacopa Monnieri Extract Supplement",
    "slug": "bacopa-monnieri-extract",
    "description": "Bacopa monnieri, also known as water hyssop, is an herb commonly used in Ayurveda. Studies have shown that supplementing Bacopa can support overall cognitive function, both by supporting memory format",
    "longDescription": "Bacopa monnieri, also known as water hyssop, is an herb commonly used in Ayurveda. Studies have shown that supplementing Bacopa can support overall cognitive function, both by supporting memory formation and by helping to manage occasional stress. Bacopa supports both the dopaminergic and serotonergic systems but works mainly by supporting the rate at which neurons communicate by increasing the proliferation of dendrites (nerve endings), thus facilitating communication between brain cells. Our B",
    "price": 17.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Bacopa_Front.jpg?v=1767119803",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Bacopa_SupplementFacts_1123_0fs0yl.jpg?v=1767119803",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Bacopa_SuppFacts.jpg?v=1767119803",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Bacopa_Instructions.jpg?v=1767119803",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Bacopa_Pills.jpg?v=1767119803"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Anxiety & Stress",
      "Brain Health",
      "Macys",
      "Memory Support",
      "Mother's Day"
    ],
    "rating": 4.7,
    "reviewCount": 2335,
    "variants": [
      {
        "id": "bacopa-monnieri-extract-v1",
        "title": "One Bottle",
        "price": 17.95,
        "available": true
      },
      {
        "id": "bacopa-monnieri-extract-v2",
        "title": "Double Pack",
        "price": 34.11,
        "available": true
      },
      {
        "id": "bacopa-monnieri-extract-v3",
        "title": "Triple Pack",
        "price": 48.47,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "dhea",
    "title": "DHEA Supplement",
    "slug": "dhea",
    "description": "DHEA (Dehydroepiandrosterone) is an endogenous hormone produced in the adrenal glands, gonads, and brain. It plays a key role in numerous bodily processes including working as an androgen and neuroste",
    "longDescription": "DHEA (Dehydroepiandrosterone) is an endogenous hormone produced in the adrenal glands, gonads, and brain. It plays a key role in numerous bodily processes including working as an androgen and neurosteroid. Natural DHEA levels peak in one's mid 20's, and decrease rapidly as one enters middle age. Taking DHEA as a supplement can help support your overall health as DHEA levels begin to decline.Soy-Free, Gluten-Free, Non-GMO",
    "price": 24.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DHEA_Front_Image_z2pzex_87282e43-e9db-490c-8719-16dab83c7651.jpg?v=1767120926",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DHEA_Supplementfacts_1123_6yair0_2fc5173d-9b33-4bb7-ac15-c922d2d2a7fc.jpg?v=1767120926",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DHEA_NewAddress_Image_3qh0nz_bec9a059-9558-42fb-a8f2-724dca48e015.jpg?v=1767120926",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DHEA_Instructions_Image_34mo4b_f8283345-af19-4143-afc9-f17eab766f88.jpg?v=1767120926",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/DHEA_Pills_Image_yzjofe_15031684-4cbf-4fe3-bc3a-8323eeb1fd06.jpg?v=1767120926"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "__ppblock:AU",
      "__ppblock:CA",
      "__ppblock:DE",
      "__ppblock:GB",
      "__ppblock:IE"
    ],
    "rating": 4.9,
    "reviewCount": 2146,
    "variants": [
      {
        "id": "dhea-v1",
        "title": "One Bottle",
        "price": 24.95,
        "available": true
      },
      {
        "id": "dhea-v2",
        "title": "Double Pack",
        "price": 47.41,
        "available": true
      },
      {
        "id": "dhea-v3",
        "title": "Triple Pack",
        "price": 67.37,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cissus-quadrangularis-extract",
    "title": "Cissus Quadrangularis Extract Supplement",
    "slug": "cissus-quadrangularis-extract",
    "description": "Cissus Quadrangularis is a perennial plant in the grape family which has a long history of use in traditional medicinal practices, and was often used to support joint, bone, and tendon health.Our Ciss",
    "longDescription": "Cissus Quadrangularis is a perennial plant in the grape family which has a long history of use in traditional medicinal practices, and was often used to support joint, bone, and tendon health.Our Cissus Extract is a potent supplement made from extracting the active ingredients from the Cissus plant. When taken as a supplement it has been shown to support joint and bone health.Soy-Free, Gluten-Free, Non-GMO",
    "price": 29.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cissus_Front_image_ipfcd0.jpg?v=1767119284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cissus_SupplementFacts_1123_j8rjg8.jpg?v=1767119284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cissus_Shopify_NewAddress_7inrxx.jpg?v=1767119284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cissus_Instructions.jpg?v=1767119284",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Cissus_Pills_Image_3dmhsc.jpg?v=1767119284"
    ],
    "category": "Joint & Bone Support",
    "categorySlug": "joint",
    "tags": [
      "__ppblock:JP",
      "__ppblock:US",
      "Antioxidants",
      "Bone & Joint",
      "Cissus Offers"
    ],
    "rating": 4.5,
    "reviewCount": 2374,
    "variants": [
      {
        "id": "cissus-quadrangularis-extract-v1",
        "title": "One Bottle",
        "price": 29.95,
        "available": true
      },
      {
        "id": "cissus-quadrangularis-extract-v2",
        "title": "Double Pack",
        "price": 56.91,
        "available": true
      },
      {
        "id": "cissus-quadrangularis-extract-v3",
        "title": "Triple Pack",
        "price": 80.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "alpha-gpc",
    "title": "Alpha GPC Supplement",
    "slug": "alpha-gpc",
    "description": "Alpha GPC is recognized as a highly bioavailable form of Choline, a water-soluble nutrient that serves as a precursor to the neurotransmitter acetylcholine. Acetylcholine is associated with various co",
    "longDescription": "Alpha GPC is recognized as a highly bioavailable form of Choline, a water-soluble nutrient that serves as a precursor to the neurotransmitter acetylcholine. Acetylcholine is associated with various cognitive functions, including memory, intelligence, and mood regulation. Alpha GPC is considered particularly effective due to its ability to efficiently cross the blood-brain barrier.What's in each capsule:Compound: 300mg Alpha GPC 50% (standardized)Active: 150mg alpha-glycerylphosphorylcholinePer 2",
    "price": 19.95,
    "images": [
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alpha-GPC_Front.jpg?v=1767120836",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alpha-GPC_SupplementFacts_1123_8gicq9.jpg?v=1767120836",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alpha_GPC_SuppFacts.jpg?v=1767120836",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alpha_GPC_Instructions.jpg?v=1767120836",
      "https://cdn.shopify.com/s/files/1/0756/3867/files/Alpha-GPC_Pills.jpg?v=1767120836"
    ],
    "category": "Vitamins & Minerals",
    "categorySlug": "vitamins",
    "tags": [
      "Brain Health",
      "Focus & Energy",
      "KL-ALPHA",
      "Macys",
      "Memory Support"
    ],
    "rating": 4.5,
    "reviewCount": 295,
    "variants": [
      {
        "id": "alpha-gpc-v1",
        "title": "One Bottle",
        "price": 19.95,
        "available": true
      },
      {
        "id": "alpha-gpc-v2",
        "title": "Double Pack",
        "price": 37.91,
        "available": true
      },
      {
        "id": "alpha-gpc-v3",
        "title": "Triple Pack",
        "price": 53.87,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  }
];
export function getFeaturedProducts(): Product[] { return products.filter(p => p.rating >= 4.7).slice(0, 4); }
export function getProductsByCategory(categorySlug: string): Product[] { return products.filter(p => p.categorySlug === categorySlug); }
export const allProducts: Product[] = [...products];
