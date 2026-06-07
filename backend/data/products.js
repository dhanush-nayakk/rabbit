// product.js:

const products =[
  {
    "name": "Urban Threads Top 1",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 0,
    "sku": "UR-001",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.5,
    "numReviews": 0
  },
  {
    "name": "Metro Mode Bottom 2",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 3,
    "sku": "ME-002",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1030853300/photo/he-wants-to-be-just-like-his-dad-when-he-grows-up.jpg?s=2048x2048&w=is&k=20&c=ptbQuVwelc3jbkJtAawHS7A5GQDobHFjNWw_W9wDvU4=",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.6,
    "numReviews": 7
  },
  {
    "name": "Style Hub Top 3",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 6,
    "sku": "ST-003",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1398610798/photo/young-woman-in-linen-shirt-shorts-and-high-heels-pointing-to-the-side-and-talking.jpg?s=2048x2048&w=is&k=20&c=AzklDwWJdrPRVfqtk6U2znRX3-QP2XoZY1vXhWX_OuI=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.7,
    "numReviews": 14
  },
  {
    "name": "Bold Edge Bottom 4",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 9,
    "sku": "BO-004",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1630280718424-2e8b76fa4252?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      }
    ],
    "rating": 3.8,
    "numReviews": 21
  },
  {
    "name": "Elegance Wear Top 5",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 12,
    "sku": "EL-005",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
      }
    ],
    "rating": 3.9,
    "numReviews": 28
  },
  {
    "name": "Urban Threads Bottom 6",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 15,
    "sku": "UR-006",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1669688174622-0393f5c6baa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D"
      }
    ],
    "rating": 4.0,
    "numReviews": 35
  },
  {
    "name": "Metro Mode Top 7",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 18,
    "sku": "ME-007",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D"
      }
    ],
    "rating": 4.1,
    "numReviews": 42
  },
  {
    "name": "Style Hub Bottom 8",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 21,
    "sku": "ST-008",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1570397369306-f42d7dbce359?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.2,
    "numReviews": 49
  },
  {
    "name": "Bold Edge Top 9",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 24,
    "sku": "BO-009",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.3,
    "numReviews": 56
  },
  {
    "name": "Elegance Wear Bottom 10",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 27,
    "sku": "EL-010",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1527010154944-f2241763d806?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.4,
    "numReviews": 63
  },
  {
    "name": "Urban Threads Top 11",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 30,
    "sku": "UR-011",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2150665711/photo/photo-of-attractive-pretty-business-lady-in-formalwear-isolated-white-background-stock-photo.jpg?s=612x612&w=0&k=20&c=c-CVmI0PVg0muuF0Ikuja860_cyK666-Q3Muzidt0gg=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.5,
    "numReviews": 70
  },
  {
    "name": "Metro Mode Bottom 12",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 33,
    "sku": "ME-012",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1153886528/photo/beautiful-woman-pointing-up-on-white-background.jpg?s=612x612&w=0&k=20&c=XNZUfW3YDc67l4bWA9UJShPOBttDYE1PtfEExkeyss0=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.6,
    "numReviews": 77
  },
  {
    "name": "Style Hub Top 13",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 36,
    "sku": "ST-013",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1537261131936-3cdff36a1ac9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.7,
    "numReviews": 84
  },
  {
    "name": "Bold Edge Bottom 14",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 39,
    "sku": "BO-014",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.8,
    "numReviews": 91
  },
  {
    "name": "Elegance Wear Top 15",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 42,
    "sku": "EL-015",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/671558022/photo/studio-shot-of-young-happy-persian-woman-smiling-with-arms-crossed-isolated-against-white.jpg?s=612x612&w=0&k=20&c=oL7GpfxA-RGN8pRPoIyFWs5thOfHwwYTq3Ul7VoCV5s=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.9,
    "numReviews": 98
  },
  {
    "name": "Urban Threads Bottom 16",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 45,
    "sku": "UR-016",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2164734023/photo/a-pretty-young-asian-offering-a-handshake-a-friendly-lady-befriending-someone-a-casual.jpg?s=612x612&w=0&k=20&c=2izm-NlqgpXbM_Ly1Hf92QzYmbKpX6jZNFoqGwMNT3Y=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.0,
    "numReviews": 5
  },
  {
    "name": "Metro Mode Top 17",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 48,
    "sku": "ME-017",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1552252059-9d77e4059ad1?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.1,
    "numReviews": 12
  },
  {
    "name": "Style Hub Bottom 18",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 1,
    "sku": "ST-018",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617662408044-cda3ab7134c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.2,
    "numReviews": 19
  },
  {
    "name": "Bold Edge Top 19",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 4,
    "sku": "BO-019",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1706246626/photo/beautiful-indian-nepali-asian-housewife-giving-expression-smiling-in-a-traditional-dress.jpg?s=612x612&w=0&k=20&c=qg5wJbzBAhLt_HNfU96WuSE3v5U8JhLoL3kUGGesB7E=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.3,
    "numReviews": 26
  },
  {
    "name": "Elegance Wear Bottom 20",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 7,
    "sku": "EL-020",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1410862405/photo/studio-shot-of-young-charming-girl-with-long-dark-hair-in-shorts-and-t-shirt-isolated-on.jpg?s=612x612&w=0&k=20&c=CVycN0QVyJzGDHbtiawKqvCo-sXWcOjb1Q-nOeQxYrE=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.4,
    "numReviews": 33
  },
  {
    "name": "Urban Threads Top 21",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 10,
    "sku": "UR-021",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1776498855/photo/indoor-portrait-of-a-man-in-white-dress.jpg?s=2048x2048&w=is&k=20&c=z3PHW6UXEmC7KO4a3G_64HJdQ55hMilgDOdtewddN1w=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.5,
    "numReviews": 40
  },
  {
    "name": "Metro Mode Bottom 22",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 13,
    "sku": "ME-022",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1687989650785-7edeaaddc7a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.6,
    "numReviews": 47
  },
  {
    "name": "Style Hub Top 23",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 16,
    "sku": "ST-023",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2150933735/photo/portrait-of-young-businesswoman-with-straight-hairstyle-wear-trendy-smart-casual-outfit.jpg?s=612x612&w=0&k=20&c=XlyHdHldGDbCq7zFAOz70KBIEmFrcMbKelZgfm4ziNg=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.7,
    "numReviews": 54
  },
  {
    "name": "Bold Edge Bottom 24",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 19,
    "sku": "BO-024",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1153886528/photo/beautiful-woman-pointing-up-on-white-background.jpg?s=612x612&w=0&k=20&c=XNZUfW3YDc67l4bWA9UJShPOBttDYE1PtfEExkeyss0=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.8,
    "numReviews": 61
  },
  {
    "name": "Elegance Wear Top 25",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 22,
    "sku": "EL-025",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1554881642/photo/indian-groom-in-a-modern-hallway-wearing-a-maroon-and-gold-accented-indian-royal-attire.jpg?s=612x612&w=0&k=20&c=BCB8YxbeLZrpxNnhQXD-xZZtouYY3Ip6DFamRUJohwM=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.9,
    "numReviews": 68
  },
  {
    "name": "Urban Threads Bottom 26",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 25,
    "sku": "UR-026",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1543960713-7538001f7c7d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.0,
    "numReviews": 75
  },
  {
    "name": "Metro Mode Top 27",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 28,
    "sku": "ME-027",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1152188164/photo/young-girl-stock-images.jpg?s=612x612&w=0&k=20&c=YjZWkX5UGn0REG0IB8pWLLffTxAT0zoI7A5ZEacFC24=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.1,
    "numReviews": 82
  },
  {
    "name": "Style Hub Bottom 28",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 31,
    "sku": "ST-028",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2216228581/photo/portrait-of-asian-beautiful-woman-standing-in-isolated-yellow-background-young-attractive.jpg?s=612x612&w=0&k=20&c=o0wyCKNDN_v9RDwGHuCMghhHuRRB3bvocyHCA1_Db1Y=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.2,
    "numReviews": 89
  },
  {
    "name": "Bold Edge Top 29",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 34,
    "sku": "BO-029",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.3,
    "numReviews": 96
  },
  {
    "name": "Elegance Wear Bottom 30",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 37,
    "sku": "EL-030",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Men wearing a white fashion blouse"
      }
    ],
    "rating": 4.4,
    "numReviews": 3
  },
  {
    "name": "Urban Threads Top 31",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 40,
    "sku": "UR-031",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1689575249400-fca1a67732b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdvbWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.5,
    "numReviews": 10
  },
  {
    "name": "Metro Mode Bottom 32",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 43,
    "sku": "ME-032",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1590330297626-d7aff25a0431?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvbWVucyUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.6,
    "numReviews": 17
  },
  {
    "name": "Style Hub Top 33",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 46,
    "sku": "ST-033",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/890289344/photo/the-perfect-outfit-means-a-perfect-day.jpg?s=2048x2048&w=is&k=20&c=CXf5Tkv8GlWOlL-NTh-Yd1JdYbZ62EICE8i-emO1coI=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.7,
    "numReviews": 24
  },
  {
    "name": "Bold Edge Bottom 34",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 49,
    "sku": "BO-034",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1lbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.8,
    "numReviews": 31
  },
  {
    "name": "Elegance Wear Top 35",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 2,
    "sku": "EL-035",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1216014710/photo/portrait-of-a-confident-and-cheerful-teenager-girl.jpg?s=612x612&w=0&k=20&c=KFQenLpdetxvRgDqmCG4w55U6lllnqRerc-HQFXUSH4=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.9,
    "numReviews": 38
  },
  {
    "name": "Urban Threads Bottom 36",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 5,
    "sku": "UR-036",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2216228581/photo/portrait-of-asian-beautiful-woman-standing-in-isolated-yellow-background-young-attractive.jpg?s=612x612&w=0&k=20&c=o0wyCKNDN_v9RDwGHuCMghhHuRRB3bvocyHCA1_Db1Y=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.0,
    "numReviews": 45
  },
  {
    "name": "Metro Mode Top 37",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 8,
    "sku": "ME-037",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1658506787944-7939ed84aaf8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.1,
    "numReviews": 52
  },
  {
    "name": "Style Hub Bottom 38",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 11,
    "sku": "ST-038",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1532074662130-17f5486532b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWVuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.2,
    "numReviews": 59
  },
  {
    "name": "Bold Edge Top 39",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 14,
    "sku": "BO-039",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1009480924/photo/photo-portrait-of-attractive-pretty-cute-lovable-fascinating-delicate-alluring-gorgeous-nice.jpg?s=2048x2048&w=is&k=20&c=U3zM0wMIHrAyRCP42CxoPGARnVHxcSe3NdB5Smr3YbA=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.3,
    "numReviews": 66
  },
  {
    "name": "Elegance Wear Bottom 40",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 17,
    "sku": "EL-040",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2205103016/photo/portrait-of-a-beautiful-young-woman-standing-and-looking-away.jpg?s=612x612&w=0&k=20&c=yXjqk-x5mA7wTqLeNjEkBs7Y9x5m6gfuWbPHIyfot-Y=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.4,
    "numReviews": 73
  },
  {
    "name": "Urban Threads Top 41",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 20,
    "sku": "UR-041",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2173678071/photo/young-man-by-building.jpg?s=612x612&w=0&k=20&c=ZEcSpFaAgUkDFgffuxcNHSs05z8cIoS3RN9gowM4SW0=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.5,
    "numReviews": 80
  },
  {
    "name": "Metro Mode Bottom 42",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 23,
    "sku": "ME-042",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1665832102899-2b3f12cf991e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG1lbiUyMGZhc2hpb258ZW58MHx8MHx8fDA%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.6,
    "numReviews": 87
  },
  {
    "name": "Style Hub Top 43",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 26,
    "sku": "ST-043",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1703693857/photo/young-smiling-asian-nepali-indian-housewife-giving-several-best-gestures-and-poses-with.jpg?s=612x612&w=0&k=20&c=ifaFQexL4VOnsqmyMiEvMbTBodWJfVnBkYWIyFB98JU=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.7,
    "numReviews": 94
  },
  {
    "name": "Bold Edge Bottom 44",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 29,
    "sku": "BO-044",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1504532883/photo/beautiful-female-putting-hand-in-hair-while-showing-her-new-denim-clothing-in-portrait-shot.jpg?s=612x612&w=0&k=20&c=tlINm5X3j2wvDanqEGUTw4SDZ4qbgs9ruhXgOtatXGM=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.8,
    "numReviews": 1
  },
  {
    "name": "Elegance Wear Top 45",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 32,
    "sku": "EL-045",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1280894769/photo/young-man-against-brick-wall.jpg?s=612x612&w=0&k=20&c=PQZO2c04YviquXPEtcfr_-UoVU9xXGUqYUZkf8Oxmvg=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.9,
    "numReviews": 8
  },
  {
    "name": "Urban Threads Bottom 46",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 35,
    "sku": "UR-046",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/666079690/photo/hipster-ready-for-the-wedding.jpg?s=612x612&w=0&k=20&c=LwrfoNSeAepo34BBeBBjgfSQkF5i0jFVKnmxwtK_0zE=",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.0,
    "numReviews": 15
  },
  {
    "name": "Metro Mode Top 47",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 38,
    "sku": "ME-047",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/671558022/photo/studio-shot-of-young-happy-persian-woman-smiling-with-arms-crossed-isolated-against-white.jpg?s=612x612&w=0&k=20&c=oL7GpfxA-RGN8pRPoIyFWs5thOfHwwYTq3Ul7VoCV5s=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.1,
    "numReviews": 22
  },
  {
    "name": "Style Hub Bottom 48",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 41,
    "sku": "ST-048",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1504532908/photo/denim-clothing-for-cute-female-relaxing-on-wooden-chair.jpg?s=612x612&w=0&k=20&c=slStD7gvTorRyG1XQp_pgPzSf6zy-pisSedpLeiJIu8=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.2,
    "numReviews": 29
  },
  {
    "name": "Bold Edge Top 49",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 44,
    "sku": "BO-049",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1599725728598-dc7ed109ff89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.3,
    "numReviews": 36
  },
  {
    "name": "Elegance Wear Bottom 50",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 47,
    "sku": "EL-050",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1688497831535-120bd47d9f9c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.4,
    "numReviews": 43
  },
  {
    "name": "Urban Threads Top 51",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 0,
    "sku": "UR-051",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1152188164/photo/young-girl-stock-images.jpg?s=612x612&w=0&k=20&c=YjZWkX5UGn0REG0IB8pWLLffTxAT0zoI7A5ZEacFC24=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.5,
    "numReviews": 50
  },
  {
    "name": "Metro Mode Bottom 52",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 3,
    "sku": "ME-052",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2042430837/photo/joyful-studio-portraits.jpg?s=612x612&w=0&k=20&c=SPzQcD0cjUbd1qzYXu-WIVlJMwqf2GaYp9rSbnrW5AM=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.6,
    "numReviews": 57
  },
  {
    "name": "Style Hub Top 53",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 6,
    "sku": "ST-053",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1620228922597-cca58f177310?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.7,
    "numReviews": 64
  },
  {
    "name": "Bold Edge Bottom 54",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 9,
    "sku": "BO-054",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1623756598261-2092cc878b63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.8,
    "numReviews": 71
  },
  {
    "name": "Elegance Wear Top 55",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 12,
    "sku": "EL-055",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1318160000/photo/photo-of-lady-with-white-background.jpg?s=612x612&w=0&k=20&c=n1Hm0oMv_ExUoynuUXcirU0enEelj-3mhWBh-gXiaxQ=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.9,
    "numReviews": 78
  },
  {
    "name": "Urban Threads Bottom 56",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 15,
    "sku": "UR-056",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2042430837/photo/joyful-studio-portraits.jpg?s=612x612&w=0&k=20&c=SPzQcD0cjUbd1qzYXu-WIVlJMwqf2GaYp9rSbnrW5AM=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.0,
    "numReviews": 85
  },
  {
    "name": "Metro Mode Top 57",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 18,
    "sku": "ME-057",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.1,
    "numReviews": 92
  },
  {
    "name": "Style Hub Bottom 58",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 21,
    "sku": "ST-058",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1623756597226-caa7154b4306?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.2,
    "numReviews": 99
  },
  {
    "name": "Bold Edge Top 59",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 24,
    "sku": "BO-059",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1334313341/photo/young-woman-facial-expression-stock-photo.jpg?s=612x612&w=0&k=20&c=wydqcjbFMqe4QeAePpcszegliIoragyDJ4fKGvbxN9A=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.3,
    "numReviews": 6
  },
  {
    "name": "Elegance Wear Bottom 60",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 27,
    "sku": "EL-060",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1456940344/photo/image-of-beautiful-young-asian-woman-on-background.jpg?s=612x612&w=0&k=20&c=uI4_2wytKP22d0yofpGqUYSLPuUjtr93usiKYGEerbQ=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.4,
    "numReviews": 13
  },
  {
    "name": "Urban Threads Top 61",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 30,
    "sku": "UR-061",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1519764622345-23439dd774f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.5,
    "numReviews": 20
  },
  {
    "name": "Metro Mode Bottom 62",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 33,
    "sku": "ME-062",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1688497831384-e40b2e5615cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.6,
    "numReviews": 27
  },
  {
    "name": "Style Hub Top 63",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 36,
    "sku": "ST-063",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1620856172/photo/smiling-teenage-girl-with-arms-crossed-over-white-background.jpg?s=612x612&w=0&k=20&c=rCw0HRffNlU9o-0q7gBji0_ANgCphZhqmqTq0b830KQ=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.7,
    "numReviews": 34
  },
  {
    "name": "Bold Edge Bottom 64",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 39,
    "sku": "BO-064",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2216228583/photo/portrait-of-asian-beautiful-woman-standing-in-isolated-yellow-background-young-attractive.jpg?s=612x612&w=0&k=20&c=OUWQ_eAZrBHpyLqztPs6MjdZvCllTrpWgJmSFaPlaHI=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.8,
    "numReviews": 41
  },
  {
    "name": "Elegance Wear Top 65",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 42,
    "sku": "EL-065",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617331647819-2495792e53e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.9,
    "numReviews": 48
  },
  {
    "name": "Urban Threads Bottom 66",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 45,
    "sku": "UR-066",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1713297644092-580d2f5f5d87?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.0,
    "numReviews": 55
  },
  {
    "name": "Metro Mode Top 67",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 48,
    "sku": "ME-067",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/478724566/photo/happy-woman-standing-with-arms-folded.jpg?s=612x612&w=0&k=20&c=fHHJ9OVnNSUhTjPPKsZuMIxyAP8amp93hYElpwIwgwc=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.1,
    "numReviews": 62
  },
  {
    "name": "Style Hub Bottom 68",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 1,
    "sku": "ST-068",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1303502096/photo/full-length-portrait-of-a-smiling-asian-businesswoman.jpg?s=612x612&w=0&k=20&c=6G0KkqRRl5xVOWP5bosGW4tL_cO3z3tT_83JwReHDWM=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.2,
    "numReviews": 69
  },
  {
    "name": "Bold Edge Top 69",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 4,
    "sku": "BO-069",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1615093826418-b7d67b17b505?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.3,
    "numReviews": 76
  },
  {
    "name": "Elegance Wear Bottom 70",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 7,
    "sku": "EL-070",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1536239859382-526c10b32153?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.4,
    "numReviews": 83
  },
  {
    "name": "Urban Threads Top 71",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 10,
    "sku": "UR-071",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1291627419/photo/portrait-young-woman-stock-photo.jpg?s=612x612&w=0&k=20&c=jwLD-EZ0nU1GAtepwplDLN5ee29-Y-gpyvjOcZT_ON4=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.5,
    "numReviews": 90
  },
  {
    "name": "Metro Mode Bottom 72",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 13,
    "sku": "ME-072",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1278983450/photo/confident-brunette-girl-holding-hands-in-pockets-of-bright-stylish-yellow-suit-and-posing-in.jpg?s=612x612&w=0&k=20&c=G4fMJGGkb3dhb3THFdGBNo1dATvygtxXxU51wsJS6QY=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.6,
    "numReviews": 97
  },
  {
    "name": "Style Hub Top 73",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 16,
    "sku": "ST-073",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1542776575-f1623249ce85?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.7,
    "numReviews": 4
  },
  {
    "name": "Bold Edge Bottom 74",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 19,
    "sku": "BO-074",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1623200693945-ec1e9991039a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTN8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.8,
    "numReviews": 11
  },
  {
    "name": "Elegance Wear Top 75",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 22,
    "sku": "EL-075",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1336292638/photo/portrait-of-young-woman-stock-photo.jpg?s=612x612&w=0&k=20&c=_r7jO3kpZdwCT5m9C1M8mjP32ojCAv8-_uYvYTKe5XE=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.9,
    "numReviews": 18
  },
  {
    "name": "Urban Threads Bottom 76",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 25,
    "sku": "UR-076",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1434646733/photo/asian-female-in-fashion-photo-session.jpg?s=612x612&w=0&k=20&c=kZcbuGzs2hx538b9WeBLdQ4LVNQRIueyIQm6Bb5bh1M=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.0,
    "numReviews": 25
  },
  {
    "name": "Metro Mode Top 77",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 28,
    "sku": "ME-077",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1605192554106-d549b1b975cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTd8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.1,
    "numReviews": 32
  },
  {
    "name": "Style Hub Bottom 78",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 31,
    "sku": "ST-078",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1547597466-50406ff4f363?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA1fHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.2,
    "numReviews": 39
  },
  {
    "name": "Bold Edge Top 79",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 34,
    "sku": "BO-079",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1698327736/photo/happy-woman-crosses-arms.jpg?s=612x612&w=0&k=20&c=oLTCj43fWgnEwiISTHEoj4g8vLLc0WUONt_zO2TPlZo=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.3,
    "numReviews": 46
  },
  {
    "name": "Elegance Wear Bottom 80",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 37,
    "sku": "EL-080",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1333760773/photo/asian-young-office-lady.jpg?s=612x612&w=0&k=20&c=s85Ut3Cm6By-18skMwwVN0Hp_fMurnXX9UgrmYKE7dA=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.4,
    "numReviews": 53
  },
  {
    "name": "Urban Threads Top 81",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 40,
    "sku": "UR-081",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1622450180332-3da1126f10a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTl8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.5,
    "numReviews": 60
  },
  {
    "name": "Metro Mode Bottom 82",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 43,
    "sku": "ME-082",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1665832102447-a853788f620c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTV8fG1lbnMlMjBmYXNoaW9ufGVufDB8fDB8fHww",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.6,
    "numReviews": 67
  },
  {
    "name": "Style Hub Top 83",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 46,
    "sku": "ST-083",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/937025870/photo/young-pretty-traditional-indian-woman-in-sari.jpg?s=612x612&w=0&k=20&c=ZN1BMcf1zsIZ-61aahqvJWrPBb-e_FMnIi-sJ2sovQs=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.7,
    "numReviews": 74
  },
  {
    "name": "Bold Edge Bottom 84",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 49,
    "sku": "BO-084",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/981250694/photo/fashion-young-woman-in-a-white-striped-pants-round-hat-on-a-colorful-yellow-background.jpg?s=612x612&w=0&k=20&c=pY2C3zt1odFnmByCiXQdzaRjsGRjBwYbpQZBW-gUJmo=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.8,
    "numReviews": 81
  },
  {
    "name": "Elegance Wear Top 85",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 2,
    "sku": "EL-085",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1303170256/photo/young-confident.jpg?s=612x612&w=0&k=20&c=LosHhuEQrO2ogKoQNTVLnUI8ooN1YFuNGSHxUkG53Yg=",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.9,
    "numReviews": 88
  },
  {
    "name": "Urban Threads Bottom 86",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 5,
    "sku": "UR-086",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1357295469/photo/cute-chic-girl.jpg?s=612x612&w=0&k=20&c=k0L_Iqtc3cZPxrpKkcyTQcDF_3zzBxGBBon0vh8rw1E=",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.0,
    "numReviews": 95
  },
  {
    "name": "Metro Mode Top 87",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 8,
    "sku": "ME-087",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/657032064/photo/casual-young-indian-girl.jpg?s=612x612&w=0&k=20&c=ucU_T2sF1dgafBQ7NyxjX8H_BIGVfB7uOKHRGTd8lf0=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.1,
    "numReviews": 2
  },
  {
    "name": "Style Hub Bottom 88",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 11,
    "sku": "ST-088",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2097095464/photo/young-asain-woman.jpg?s=612x612&w=0&k=20&c=Bz_nYjdvJuBlwGK2QJSWxlF7r6Pj45nge7tiSQxjX7U=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.2,
    "numReviews": 9
  },
  {
    "name": "Bold Edge Top 89",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 14,
    "sku": "BO-089",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1557684387-08927d28c72a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTExfHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.3,
    "numReviews": 16
  },
  {
    "name": "Elegance Wear Bottom 90",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 17,
    "sku": "EL-090",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1687186563531-7c177e5894fe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE4fHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.4,
    "numReviews": 23
  },
  {
    "name": "Urban Threads Top 91",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 20,
    "sku": "UR-091",
    "category": "Top Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1152188129/photo/young-girl-stock-images.jpg?s=612x612&w=0&k=20&c=ldEn2zsax_Bbd5bpCOQv5Mxc1_dtb_YvPADYQwtyA1A=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.5,
    "numReviews": 30
  },
  {
    "name": "Metro Mode Bottom 92",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 23,
    "sku": "ME-092",
    "category": "Bottom Wear",
    "brand": "Metro Mode",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1163755945/photo/full-body-of-beautiful-young-asian-woman-pointing-up.jpg?s=612x612&w=0&k=20&c=1wrsXp8DQBhRRyzQIhBxwQmddnzhGS942rTXcz0d5Sw=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 3.6,
    "numReviews": 37
  },
  {
    "name": "Style Hub Top 93",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 26,
    "sku": "ST-093",
    "category": "Top Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1624835567150-0c530a20d8cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTIwfHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 3.7,
    "numReviews": 44
  },
  {
    "name": "Bold Edge Bottom 94",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 29,
    "sku": "BO-094",
    "category": "Bottom Wear",
    "brand": "Bold Edge",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1690366911138-bd50985e0379?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM0fHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 3.8,
    "numReviews": 51
  },
  {
    "name": "Elegance Wear Top 95",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 32,
    "sku": "EL-095",
    "category": "Top Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Gray",
      "Red"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2164734006/photo/a-young-asian-woman-offering-gentle-reminders-politely-saying-no-in-a-friendly-flirty-or.jpg?s=612x612&w=0&k=20&c=ebYju8Ova3gfdMaPmUE2xLz00WSGleyrWkPabYznRyE=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 3.9,
    "numReviews": 58
  },
  {
    "name": "Urban Threads Bottom 96",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 29.99,
    "discountPrice": 29.99,
    "countInStock": 35,
    "sku": "UR-096",
    "category": "Bottom Wear",
    "brand": "Urban Threads",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Red",
      "Black"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/2063093894/photo/young-asian-business-woman-pointing-up-to-copy-space-and-looking-at-camera-with-smile-face.jpg?s=612x612&w=0&k=20&c=NqSaUm3kDq_T_YYUOGlnzovep3gdSuDQneiv7Xsc13k=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.0,
    "numReviews": 65
  },
  {
    "name": "Metro Mode Top 97",
    "description": "Cotton top wear item designed for men under the Business Casual line.",
    "price": 39.99,
    "discountPrice": 38.49,
    "countInStock": 38,
    "sku": "ME-097",
    "category": "Top Wear",
    "brand": "Metro Mode",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Black",
      "Blue"
    ],
    "collections": "Business Casual",
    "material": "Cotton",
    "gender": "Men",
    "images": [
      {
        "url": "https://plus.unsplash.com/premium_photo-1690366914456-5b94ee2ab94e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMwfHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Man wearing a blue button-down Oxford shirt"
      }
    ],
    "rating": 4.1,
    "numReviews": 72
  },
  {
    "name": "Style Hub Bottom 98",
    "description": "Denim bottom wear item designed for men under the Weekend Vibes line.",
    "price": 49.99,
    "discountPrice": 46.99,
    "countInStock": 41,
    "sku": "ST-098",
    "category": "Bottom Wear",
    "brand": "Style Hub",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "Blue",
      "White"
    ],
    "collections": "Weekend Vibes",
    "material": "Denim",
    "gender": "Men",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1642886512785-b5fee9faad7f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI0fHxtZW5zJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D",
        "altText": "Woman wearing a white fashion blouse"
      }
    ],
    "rating": 4.2,
    "numReviews": 79
  },
  {
    "name": "Bold Edge Top 99",
    "description": "Polyester top wear item designed for women under the Summer Essentials line.",
    "price": 59.99,
    "discountPrice": 55.49,
    "countInStock": 44,
    "sku": "BO-099",
    "category": "Top Wear",
    "brand": "Bold Edge",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "White",
      "Beige"
    ],
    "collections": "Summer Essentials",
    "material": "Polyester",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1504268526/photo/smiling-happy-asian-woman-with-her-finger-pointing-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=yI1rvugbpf_Y313nw0Gi45KOxYVbffmkw1aV2HKeJFs=",
        "altText": "Pair of slim-fit men's chinos"
      }
    ],
    "rating": 4.3,
    "numReviews": 86
  },
  {
    "name": "Elegance Wear Bottom 100",
    "description": "Linen Blend bottom wear item designed for women under the Formal Attire line.",
    "price": 69.99,
    "discountPrice": 63.99,
    "countInStock": 47,
    "sku": "EL-100",
    "category": "Bottom Wear",
    "brand": "Elegance Wear",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "Beige",
      "Gray"
    ],
    "collections": "Formal Attire",
    "material": "Linen Blend",
    "gender": "Women",
    "images": [
      {
        "url": "https://media.istockphoto.com/id/1155163473/photo/full-body-of-beautiful-young-asian-woman-pointing-up.jpg?s=612x612&w=0&k=20&c=bhS10eG-oF-nCWUxhDi_vJml-waA-dr8nGkLyvdqcys=",
        "altText": "Woman wearing flowy palazzo pants"
      }
    ],
    "rating": 4.4,
    "numReviews": 93
  }
]

module.exports = products;
