/**
 * Andhra Pradesh 24-District Regional Agriculture Reference Dataset.
 * Grounded in ANGRAU, ICAR, and KVK agro-climatic zone patterns.
 *
 * NOTE: Never contains fabricated outbreak statistics or fake sensor logs.
 * Explicitly tagged with institutional references for verification.
 */

export const AP_DISTRICTS_DATA = [
  { name: 'Kurnool', zone: 'Scarce Rainfall', soil: 'Black & Red', crops: ['Cotton', 'Groundnut', 'Gram (Chickpea)', 'Red Gram', 'Onion'], issues: ['Pink Bollworm', 'Gram Pod Borer', 'Fusarium Wilt'], irrigation: 'Rainfed / Canal / Drip', source: 'ANGRAU / KVK Banavasi' },
  { name: 'Nandyal', zone: 'Scarce Rainfall', soil: 'Deep Black Cotton', crops: ['Gram (Chickpea)', 'Cotton', 'Paddy', 'Maize', 'Red Gram'], issues: ['Gram Pod Borer', 'Wilt', 'Dry Root Rot'], irrigation: 'Canal / Borewell', source: 'ANGRAU / RARS Nandyal' },
  { name: 'Anantapur', zone: 'Scarce Rainfall', soil: 'Red Sandy Loam', crops: ['Groundnut', 'Red Gram', 'Castor', 'Maize', 'Banana'], issues: ['Tikka Leaf Spot', 'Stem Necrosis', 'Drought Stress'], irrigation: 'Rainfed / Drip / Sprinkler', source: 'ANGRAU / ARS Ananthapuramu' },
  { name: 'Sri Sathya Sai', zone: 'Scarce Rainfall', soil: 'Red Gravelly / Sandy', crops: ['Groundnut', 'Red Gram', 'Ragi', 'Mango', 'Tomato'], issues: ['Tikka Leaf Spot', 'Leaf Curl', 'Moisture Stress'], irrigation: 'Drip / Borewell', source: 'KVK Reddipalli / ANGRAU' },
  { name: 'Kadapa', zone: 'Southern', soil: 'Red & Black', crops: ['Groundnut', 'Cotton', 'Turmeric', 'Banana', 'Gram'], issues: ['Rhizome Rot', 'Wilt', 'Sucking Pests'], irrigation: 'Borewell / Drip / Canal', source: 'ANGRAU / KVK Utukur' },
  { name: 'Chittoor', zone: 'Southern', soil: 'Red Loamy', crops: ['Tomato', 'Mango', 'Groundnut', 'Sugarcane', 'Vegetables'], issues: ['Tomato Early/Late Blight', 'Leaf Curl Virus', 'Thrips'], irrigation: 'Borewell / Drip', source: 'ANGRAU / KVK Kalikiri' },
  { name: 'Tirupati', zone: 'Southern', soil: 'Red Sandy Loam', crops: ['Paddy', 'Groundnut', 'Mango', 'Sugarcane', 'Tomato'], issues: ['Blast', 'Brown Planthopper', 'Fruit Borer'], irrigation: 'Tank / Borewell / Drip', source: 'ANGRAU / RARS Tirupati' },
  { name: 'Guntur', zone: 'Krishna', soil: 'Black & Alluvial', crops: ['Chilli', 'Cotton', 'Paddy', 'Black Gram', 'Turmeric'], issues: ['Thrips (Black/Yellow)', 'Leaf Curl Virus', 'Pink Bollworm'], irrigation: 'Canal / Drip / Borewell', source: 'ANGRAU / RARS Lam Guntur' },
  { name: 'Palnadu', zone: 'Krishna', soil: 'Black & Red Loam', crops: ['Chilli', 'Cotton', 'Red Gram', 'Gram', 'Paddy'], issues: ['Thrips', 'Pink Bollworm', 'Pod Borer'], irrigation: 'Canal / Borewell', source: 'ANGRAU / RARS Lam' },
  { name: 'Prakasam', zone: 'Krishna / Southern', soil: 'Black & Red', crops: ['Cotton', 'Chilli', 'Gram', 'Red Gram', 'Black Gram'], issues: ['Gram Pod Borer', 'Fusarium Wilt', 'Thrips'], irrigation: 'Rainfed / Canal / Drip', source: 'ANGRAU / KVK Darsi' },
  { name: 'Bapatla', zone: 'Krishna', soil: 'Alluvial & Coastal Sandy', crops: ['Paddy', 'Black Gram', 'Cotton', 'Chilli', 'Maize'], issues: ['BPH', 'Bacterial Leaf Blight', 'Powdery Mildew'], irrigation: 'Canal / Lift', source: 'ANGRAU / Agricultural College Bapatla' },
  { name: 'Krishna', zone: 'Krishna', soil: 'Delta Alluvial', crops: ['Paddy', 'Black Gram', 'Cotton', 'Maize', 'Sugarcane'], issues: ['BPH', 'Sheath Blight', 'Stem Borer'], irrigation: 'Canal (Delta)', source: 'ANGRAU / KVK Garikapadu' },
  { name: 'NTR', zone: 'Krishna', soil: 'Alluvial & Black', crops: ['Cotton', 'Chilli', 'Mango', 'Paddy', 'Maize'], issues: ['Pink Bollworm', 'Thrips', 'Mango Hopper'], irrigation: 'Canal / Borewell / Drip', source: 'ANGRAU / KVK Ghantasala' },
  { name: 'East Godavari', zone: 'Godavari', soil: 'Alluvial Delta', crops: ['Paddy', 'Black Gram', 'Banana', 'Sugarcane', 'Vegetables'], issues: ['BPH', 'Blast', 'Banana Sigatoka'], irrigation: 'Canal (Delta)', source: 'ANGRAU / APRRI Maruteru' },
  { name: 'West Godavari', zone: 'Godavari', soil: 'Alluvial Delta', crops: ['Paddy', 'Black Gram', 'Maize', 'Sugarcane', 'Banana'], issues: ['BPH', 'Sheath Blight', 'Stem Borer'], irrigation: 'Canal (Delta)', source: 'ANGRAU / APRRI Maruteru' },
  { name: 'Eluru', zone: 'Godavari', soil: 'Red & Alluvial', crops: ['Paddy', 'Maize', 'Oil Palm', 'Banana', 'Sugarcane'], issues: ['Fall Armyworm', 'Stem Borer', 'Root Rot'], irrigation: 'Canal / Borewell', source: 'ANGRAU / KVK Undi' },
  { name: 'Kakinada', zone: 'Godavari', soil: 'Alluvial & Sandy Loam', crops: ['Paddy', 'Black Gram', 'Banana', 'Cashew', 'Vegetables'], issues: ['Blast', 'BPH', 'Tea Mosquito Bug'], irrigation: 'Canal / Tank', source: 'ANGRAU / KVK Pandirimamidi' },
  { name: 'Konaseema', zone: 'Godavari', soil: 'Coastal Alluvial', crops: ['Paddy', 'Coconut', 'Banana', 'Black Gram'], issues: ['BPH', 'Stem Borer', 'Basal Stem Rot'], irrigation: 'Canal (Delta)', source: 'ANGRAU / HRS Ambajipeta' },
  { name: 'Visakhapatnam', zone: 'North Coastal', soil: 'Red Loamy', crops: ['Paddy', 'Cashew', 'Mango', 'Sugarcane', 'Vegetables'], issues: ['Blast', 'Leaf Folder', 'Anthracnose'], irrigation: 'Rainfed / Tank / Canal', source: 'ANGRAU / RARS Anakapalle' },
  { name: 'Anakapalli', zone: 'North Coastal', soil: 'Red Loamy & Alluvial', crops: ['Sugarcane', 'Paddy', 'Mango', 'Cashew', 'Black Gram'], issues: ['Red Rot', 'Early Shoot Borer', 'Blast'], irrigation: 'Canal / Borewell', source: 'ANGRAU / RARS Anakapalle' },
  { name: 'Srikakulam', zone: 'North Coastal', soil: 'Red Sandy & Alluvial', crops: ['Paddy', 'Black Gram', 'Green Gram', 'Groundnut', 'Cashew'], issues: ['BPH', 'Gall Midge', 'Tikka Leaf Spot'], irrigation: 'Canal / Tank', source: 'ANGRAU / KVK Amadalavalasa' },
  { name: 'Vizianagaram', zone: 'North Coastal', soil: 'Red Loamy', crops: ['Paddy', 'Maize', 'Mesta', 'Mango', 'Green Gram'], issues: ['Fall Armyworm', 'Blast', 'Stem Borer'], irrigation: 'Tank / Canal / Rainfed', source: 'ANGRAU / KVK Rastakuntubai' },
  { name: 'Parvathipuram Manyam', zone: 'North Coastal / Tribal', soil: 'Red Laterite Loam', crops: ['Paddy', 'Maize', 'Turmeric', 'Red Gram', 'Millets'], issues: ['Leaf Spot', 'Pod Borer', 'Rhizome Rot'], irrigation: 'Rainfed / Hill Streams', source: 'ANGRAU / KVK Rastakuntubai' },
  { name: 'Alluri Sitharama Raju', zone: 'High Altitude Tribal', soil: 'Laterite & Forest Loam', crops: ['Coffee', 'Pepper', 'Turmeric', 'Ginger', 'Millets'], issues: ['Rhizome Rot', 'Leaf Rust', 'White Stem Borer'], irrigation: 'Rainfed / Spring', source: 'ANGRAU / HRS Chintapalli' },
]

export const VERIFIED_INSTITUTIONS = [
  { name: 'ICAR', full: 'Indian Council of Agricultural Research', url: 'https://icar.org.in/' },
  { name: 'ANGRAU', full: 'Acharya N.G. Ranga Agricultural University (AP)', url: 'https://angrau.ac.in/' },
  { name: 'PJTSAU', full: 'Professor Jayashankar Telangana Agricultural University', url: 'https://pjtsau.edu.in/' },
  { name: 'ICRISAT', full: 'International Crops Research Institute for the Semi-Arid Tropics', url: 'https://www.icrisat.org/' },
  { name: 'DPPQS', full: 'Directorate of Plant Protection, Quarantine & Storage', url: 'https://ppqs.gov.in/' },
  { name: 'AGMARKNET', full: 'Agricultural Marketing Information Network', url: 'https://agmarknet.gov.in/' },
]
