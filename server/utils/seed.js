require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Challenge = require('../models/Challenge');
const Article = require('../models/Article');

const seedChallenges = [
  {
    title: 'Save Water for 7 Days',
    description: 'Take shorter showers, turn off taps while brushing, and reuse water where possible for 7 consecutive days.',
    points: 50,
    duration: 7,
  },
  {
    title: 'Avoid Single-Use Plastic',
    description: 'Carry your own reusable bag, bottle, and cutlery for 5 days.',
    points: 40,
    duration: 5,
  },
  {
    title: 'Walk Instead of Using a Vehicle',
    description: 'Choose walking or cycling for short trips under 3 km for 5 days.',
    points: 45,
    duration: 5,
  },
  {
    title: 'Save Electricity Daily',
    description: 'Switch off unused lights, fans, and unplug idle chargers for 7 days.',
    points: 50,
    duration: 7,
  },
  {
    title: 'Plant a Tree',
    description: 'Plant a sapling in your neighborhood, school, or community garden and care for it.',
    points: 60,
    duration: 1,
  },
];

const seedArticles = [
  {
    title: 'Understanding UN SDG 13: Climate Action',
    category: 'Climate Change',
    description: 'Learn why Sustainable Development Goal 13 is critical and how everyday habits contribute to global climate resilience.',
    content: 'Climate change is one of the defining challenges of our time. UN Sustainable Development Goal 13 calls for urgent action to combat climate change and its impacts. While governments and industries play a major role, individual daily actions—such as conserving energy, reducing waste, and choosing sustainable transport—collectively build a culture of environmental responsibility.',
    tips: [
      'Track your daily eco-friendly habits to build lasting awareness.',
      'Share climate knowledge with friends, family, and classmates.',
      'Support local green initiatives and community cleanups.',
    ],
  },
  {
    title: 'Global Warming: Causes and Everyday Solutions',
    category: 'Global Warming',
    description: 'A clear look at greenhouse gases, rising temperatures, and practical steps anyone can take.',
    content: 'Global warming refers to the long-term heating of Earth’s climate system due to human activities, primarily fossil fuel burning, which increases heat-trapping greenhouse gas levels in Earth’s atmosphere. Reducing electricity waste, walking or cycling for short distances, and supporting renewable energy are simple, effective ways to lower your personal footprint.',
    tips: [
      'Switch to LED bulbs and unplug electronics when not in use.',
      'Use public transit, carpool, cycle, or walk whenever possible.',
    ],
  },
  {
    title: 'The Power of Tree Plantation',
    category: 'Tree Plantation',
    description: 'How planting and protecting trees helps absorb carbon dioxide, cool cities, and restore biodiversity.',
    content: 'Trees are natural carbon sinks. They absorb carbon dioxide, release oxygen, prevent soil erosion, and provide habitats for wildlife. Urban trees also reduce the heat island effect, keeping neighborhoods cooler during hot summers.',
    tips: [
      'Plant native tree species that thrive in your local climate.',
      'Water young saplings regularly during their first two years.',
    ],
  },
  {
    title: 'Water Conservation at Home',
    category: 'Water Conservation',
    description: 'Simple habits to save hundreds of liters of fresh water every week.',
    content: 'Freshwater is a precious and limited resource. Fixing leaking taps, turning off the faucet while brushing teeth, and using a bucket instead of a hose for washing vehicles can save thousands of liters of water each year.',
    tips: [
      'Fix dripping faucets promptly—a single drip wastes liters daily.',
      'Collect rainwater for watering garden plants.',
    ],
  },
  {
    title: 'Renewable Energy for a Cleaner Future',
    category: 'Renewable Energy',
    description: 'Exploring solar, wind, and clean energy transitions.',
    content: 'Renewable energy comes from natural sources that are constantly replenished, such as sunlight and wind. Unlike fossil fuels, renewables produce little to no greenhouse gas emissions during operation, making them essential for a sustainable future.',
    tips: [
      'Maximize natural daylight during the day instead of artificial lighting.',
      'Consider solar-powered chargers or outdoor lights.',
    ],
  },
  {
    title: 'Smart Waste Management & Recycling',
    category: 'Waste Management',
    description: 'How segregating waste and composting reduces landfill methane emissions.',
    content: 'Proper waste segregation—separating wet organic waste from dry recyclables—keeps valuable materials out of landfills. Composting food scraps turns waste into nutrient-rich soil while preventing methane emissions.',
    tips: [
      'Keep separate bins for dry recyclables and wet organic waste.',
      'Rinse plastic and glass containers before recycling.',
    ],
  },
  {
    title: 'Saying No to Single-Use Plastic',
    category: 'Plastic Pollution',
    description: 'Practical ways to cut down on disposable plastics in daily life.',
    content: 'Single-use plastics like straws, bags, and wrappers often end up in waterways and oceans, harming marine life. Carrying a reusable water bottle and cloth shopping bag is one of the easiest habits to adopt.',
    tips: [
      'Keep a foldable cloth bag in your backpack or car.',
      'Choose products with minimal or recyclable packaging.',
    ],
  },
  {
    title: 'Building a Sustainable Lifestyle',
    category: 'Sustainable Lifestyle',
    description: 'Small daily choices that add up to a greener, healthier life.',
    content: 'Sustainability is not about perfection—it is about consistent, mindful choices. Buying only what you need, repairing items instead of discarding them, and eating more plant-rich meals all contribute to a healthier planet.',
    tips: [
      'Follow the 5 Rs: Refuse, Reduce, Reuse, Repurpose, Recycle.',
      'Set weekly eco-goals and celebrate your progress.',
    ],
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Bootstrap admin from environment variables
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@ecotrack.local').toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
    const adminName = process.env.ADMIN_NAME || 'EcoTrack Admin';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        leaderboardVisibility: false,
      });
      console.log(`Admin user created: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }

    const challengeCount = await Challenge.countDocuments();
    if (challengeCount === 0) {
      await Challenge.insertMany(seedChallenges);
      console.log('Seeded initial green challenges');
    }

    const articleCount = await Article.countDocuments();
    if (articleCount === 0) {
      await Article.insertMany(seedArticles);
      console.log('Seeded climate awareness articles');
    }

    console.log('Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
