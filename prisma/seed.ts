import { PrismaClient } from '@prisma/client';
import { ACHIEVEMENT_DEFINITIONS } from '../src/lib/achievements';

const prisma = new PrismaClient();

// Game data from the existing JSON
const gamesData = [
  {
    slug: 'neon-blaster', title: 'Neon Blaster', description: 'Navigate through neon-lit corridors and blast your way through waves of enemies in this fast-paced arcade shooter. Features retro-inspired pixel art with modern particle effects and an electrifying soundtrack that keeps you pumped through every level.',
    shortDescription: 'Blast through neon waves in this retro-futuristic shooter', instructions: 'Use WASD or Arrow Keys to move your ship. Press Space to shoot. Collect power-ups for special abilities. Survive as long as you can!',
    categories: ['action', 'arcade'], tags: ['shooter', 'retro', 'neon', 'fast-paced'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/neon-blaster/thumb.svg', coverImage: '/images/games/neon-blaster/cover.svg', screenshots: [], developer: 'PixelForge Studios', version: '1.2.0',
    controls: { type: ['keyboard'], keyboardControls: { 'WASD / Arrows': 'Move', 'Space': 'Shoot', 'Shift': 'Special Ability' } },
    playCount: 284500, rating: 4.7, ratingCount: 1823, featured: true, isNew: false, isTrending: true, bundlePath: '/games/neon-blaster/index.html', bundleSize: 3200000,
    publishedAt: new Date('2025-01-15'),
  },
  {
    slug: 'puzzle-dimension', title: 'Puzzle Dimension', description: 'A mind-bending puzzle game where you manipulate space and gravity to solve increasingly complex challenges. Each level introduces new mechanics that will test your spatial reasoning and creativity. Beautiful minimalist design with soothing ambient music.',
    shortDescription: 'Bend space and gravity in this mesmerizing puzzle adventure', instructions: 'Click and drag blocks to move them. Use the gravity toggle button to change direction. Connect all the light orbs to complete each level.',
    categories: ['puzzle'], tags: ['brain-teaser', 'minimalist', 'relaxing', 'spatial'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/puzzle-dimension/thumb.svg', coverImage: '/images/games/puzzle-dimension/cover.svg', screenshots: [], developer: 'Mindcraft Games', version: '2.0.1',
    controls: { type: ['mouse', 'touch'], keyboardControls: { 'Mouse Click': 'Select & Move', 'R': 'Reset Level', 'G': 'Toggle Gravity' } },
    playCount: 192300, rating: 4.9, ratingCount: 2456, featured: true, isNew: false, isTrending: true, bundlePath: '/games/puzzle-dimension/index.html', bundleSize: 1800000,
    publishedAt: new Date('2025-02-20'),
  },
  {
    slug: 'turbo-drift', title: 'Turbo Drift', description: 'Feel the rush of adrenaline as you drift through tight corners and race against the clock in this high-octane racing game. Unlock new cars, customize your ride, and compete on tracks inspired by real-world circuits.',
    shortDescription: 'Drift through insane tracks at breakneck speed', instructions: 'Arrow Keys to steer and accelerate. Space for handbrake. Drift through corners to build up turbo boost. Press N for nitro when the bar is full.',
    categories: ['racing', 'action'], tags: ['cars', 'drift', 'speed', 'competitive'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/turbo-drift/thumb.svg', coverImage: '/images/games/turbo-drift/cover.svg', screenshots: [], developer: 'Velocity Games', version: '1.5.0',
    controls: { type: ['keyboard'], keyboardControls: { 'Arrow Keys': 'Steer & Accelerate', 'Space': 'Handbrake', 'N': 'Nitro' } },
    playCount: 156800, rating: 4.5, ratingCount: 1234, featured: false, isNew: false, isTrending: true, bundlePath: '/games/turbo-drift/index.html', bundleSize: 4500000,
    publishedAt: new Date('2025-01-28'),
  },
  {
    slug: 'shadow-quest', title: 'Shadow Quest', description: 'Embark on an epic adventure through dark forests and ancient ruins. Battle mythical creatures, solve environmental puzzles, and uncover the secrets of a forgotten civilization. Features a branching narrative with multiple endings.',
    shortDescription: 'Epic dark fantasy adventure with branching stories', instructions: 'WASD to move. Mouse to aim and attack. E to interact. I for inventory. Q for special ability. Explore and find hidden secrets!',
    categories: ['rpg', 'adventure'], tags: ['fantasy', 'story-rich', 'exploration', 'dark'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/shadow-quest/thumb.svg', coverImage: '/images/games/shadow-quest/cover.svg', screenshots: [], developer: 'DarkForge Interactive', version: '1.0.0',
    controls: { type: ['keyboard', 'mouse'], keyboardControls: { 'WASD': 'Move', 'Mouse': 'Aim & Attack', 'E': 'Interact', 'I': 'Inventory' } },
    playCount: 98700, rating: 4.8, ratingCount: 876, featured: true, isNew: true, isTrending: false, bundlePath: '/games/shadow-quest/index.html', bundleSize: 8500000,
    publishedAt: new Date('2025-03-10'),
  },
  {
    slug: 'stack-master', title: 'Stack Master', description: 'How high can you stack? Test your timing and precision in this addictive arcade game. Perfectly aligned blocks earn bonus points, while misaligned ones shrink the platform. Simple to learn, impossible to master.',
    shortDescription: 'Stack blocks to the sky in this addictive arcade challenge', instructions: 'Tap or click to drop each block. Try to align them perfectly for bonus points. The game gets faster as you go higher!',
    categories: ['arcade', 'puzzle'], tags: ['casual', 'addictive', 'timing', 'highscore'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/stack-master/thumb.svg', coverImage: '/images/games/stack-master/cover.svg', screenshots: [], developer: 'CasualByte', version: '1.1.0',
    controls: { type: ['mouse', 'touch'], keyboardControls: { 'Click / Tap': 'Drop Block', 'Space': 'Drop Block' } },
    playCount: 421000, rating: 4.3, ratingCount: 3456, featured: false, isNew: false, isTrending: true, bundlePath: '/games/stack-master/index.html', bundleSize: 980000,
    publishedAt: new Date('2024-11-05'),
  },
  {
    slug: 'kingdom-defense', title: 'Kingdom Defense', description: 'Defend your kingdom from waves of invaders in this strategic tower defense game. Build and upgrade towers, deploy special units, and use powerful spells to protect your realm. Multiple difficulty modes and endless challenges await.',
    shortDescription: 'Build towers and defend your kingdom from invaders', instructions: 'Click on empty spots to build towers. Click towers to upgrade them. Use the spell bar at the bottom for special abilities. Survive all waves to win!',
    categories: ['strategy'], tags: ['tower-defense', 'medieval', 'tactical', 'waves'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/kingdom-defense/thumb.svg', coverImage: '/images/games/kingdom-defense/cover.svg', screenshots: [], developer: 'StrategyFirst', version: '2.1.0',
    controls: { type: ['mouse'], keyboardControls: { 'Mouse Click': 'Build / Select', '1-4': 'Select Tower Type', 'Space': 'Fast Forward' } },
    playCount: 167400, rating: 4.6, ratingCount: 1567, featured: true, isNew: false, isTrending: false, bundlePath: '/games/kingdom-defense/index.html', bundleSize: 5200000,
    publishedAt: new Date('2024-12-20'),
  },
  {
    slug: 'pixel-soccer', title: 'Pixel Soccer', description: 'Experience the beautiful game in retro pixel style! Choose your team, compete in tournaments, and score spectacular goals. Features quick matches, tournament mode, and local multiplayer support.',
    shortDescription: 'Retro pixel-style soccer with tournament mode', instructions: 'Arrow Keys to move your player. Z to pass, X to shoot, C to tackle. Master timing for power shots and curve balls!',
    categories: ['sports', 'arcade'], tags: ['soccer', 'multiplayer', 'retro', 'tournament'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/pixel-soccer/thumb.svg', coverImage: '/images/games/pixel-soccer/cover.svg', screenshots: [], developer: 'RetroSport Games', version: '1.3.2',
    controls: { type: ['keyboard'], keyboardControls: { 'Arrow Keys': 'Move', 'Z': 'Pass', 'X': 'Shoot', 'C': 'Tackle' } },
    playCount: 134200, rating: 4.4, ratingCount: 987, featured: false, isNew: true, isTrending: false, bundlePath: '/games/pixel-soccer/index.html', bundleSize: 2800000,
    publishedAt: new Date('2025-03-01'),
  },
  {
    slug: 'cyber-runner', title: 'Cyber Runner', description: 'Run, jump, and slide through a cyberpunk cityscape in this fast-paced endless runner. Dodge obstacles, collect data chips, and unlock new characters with unique abilities. The city never sleeps, and neither should you.',
    shortDescription: 'Endless running through a neon cyberpunk city', instructions: 'Swipe Up or press Space to jump. Swipe Down or press S to slide. Swipe Left/Right or A/D to change lanes. Collect chips to unlock characters!',
    categories: ['action', 'arcade'], tags: ['endless-runner', 'cyberpunk', 'fast-paced', 'collect'], gameType: 'GAME_2D' as const, thumbnail: '/images/games/cyber-runner/thumb.svg', coverImage: '/images/games/cyber-runner/cover.svg', screenshots: [], developer: 'NeonBit Studios', version: '1.0.5',
    controls: { type: ['keyboard', 'touch'], keyboardControls: { 'Space / Up': 'Jump', 'S / Down': 'Slide', 'A/D': 'Change Lane' } },
    playCount: 267800, rating: 4.5, ratingCount: 2100, featured: false, isNew: true, isTrending: true, bundlePath: '/games/cyber-runner/index.html', bundleSize: 3600000,
    publishedAt: new Date('2025-03-15'),
  },
];

const categoriesData = [
  { slug: 'action', name: 'Action', description: 'Fast-paced games with intense combat and thrilling challenges', icon: 'Zap', color: '#ef4444' },
  { slug: 'puzzle', name: 'Puzzle', description: 'Brain-teasing games that challenge your logic and creativity', icon: 'Puzzle', color: '#a855f7' },
  { slug: 'arcade', name: 'Arcade', description: 'Classic arcade-style games with simple controls and addictive gameplay', icon: 'Gamepad2', color: '#3b82f6' },
  { slug: 'racing', name: 'Racing', description: 'High-speed racing games with exciting tracks and vehicles', icon: 'Car', color: '#06b6d4' },
  { slug: 'rpg', name: 'RPG', description: 'Role-playing adventures with rich stories and character progression', icon: 'Sword', color: '#f59e0b' },
  { slug: 'strategy', name: 'Strategy', description: 'Strategic thinking games that test your planning and tactics', icon: 'Brain', color: '#22c55e' },
  { slug: 'sports', name: 'Sports', description: 'Competitive sports games from football to basketball and more', icon: 'Trophy', color: '#ec4899' },
  { slug: 'adventure', name: 'Adventure', description: 'Explore vast worlds and embark on epic quests', icon: 'Compass', color: '#8b5cf6' },
];

async function main() {
  console.log('Seeding database...');

  // 1. Seed categories
  console.log('Creating categories...');
  const categoryMap = new Map<string, string>();
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categoryMap.set(cat.slug, created.id);
  }
  console.log(`  ${categoriesData.length} categories created`);

  // 2. Seed games with category relations
  console.log('Creating games...');
  for (const gameData of gamesData) {
    const { categories, ...game } = gameData;
    const created = await prisma.game.upsert({
      where: { slug: game.slug },
      update: { ...game },
      create: { ...game },
    });

    // Link categories
    for (const catSlug of categories) {
      const categoryId = categoryMap.get(catSlug);
      if (categoryId) {
        await prisma.gameCategory.upsert({
          where: { gameId_categoryId: { gameId: created.id, categoryId } },
          update: {},
          create: { gameId: created.id, categoryId },
        });
      }
    }
  }
  console.log(`  ${gamesData.length} games created`);

  // 3. Seed achievements
  console.log('Creating achievements...');
  for (const achievement of ACHIEVEMENT_DEFINITIONS) {
    await prisma.achievement.upsert({
      where: { slug: achievement.slug },
      update: achievement,
      create: achievement,
    });
  }
  console.log(`  ${ACHIEVEMENT_DEFINITIONS.length} achievements created`);

  // 4. Create leaderboards for each game
  console.log('Creating leaderboards...');
  const games = await prisma.game.findMany({ select: { id: true, title: true } });
  for (const game of games) {
    await prisma.leaderboard.upsert({
      where: { gameId_type_period: { gameId: game.id, type: 'HIGH_SCORE', period: 'ALL_TIME' } },
      update: {},
      create: { gameId: game.id, name: 'High Score', type: 'HIGH_SCORE', period: 'ALL_TIME' },
    });
  }
  console.log(`  ${games.length} leaderboards created`);

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
