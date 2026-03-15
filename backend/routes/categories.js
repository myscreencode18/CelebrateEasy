const express = require('express');
const router = express.Router();

const CATEGORIES = [
  { id: 'decorator', label: 'Decorator', icon: '🎈', description: 'Balloon & theme decoration' },
  { id: 'bakery', label: 'Bakery', icon: '🎂', description: 'Custom cakes & desserts' },
  { id: 'photographer', label: 'Photographer', icon: '📸', description: 'Event photography & reels' },
  { id: 'musician', label: 'DJ / Music', icon: '🎵', description: 'Music & entertainment' },
  { id: 'caterer', label: 'Caterer', icon: '🍽️', description: 'Food & snacks' },
  { id: 'balloon_artist', label: 'Balloon Artist', icon: '🎉', description: 'Balloon sculptures' },
  { id: 'magician', label: 'Magician', icon: '🪄', description: 'Magic shows & entertainment' },
  { id: 'florist', label: 'Florist', icon: '🌸', description: 'Flower arrangements' },
  { id: 'entertainer', label: 'Entertainer', icon: '🎭', description: 'Hosts & performers' },
  { id: 'venue', label: 'Venue', icon: '🏠', description: 'Party venues & spaces' },
];

router.get('/', (req, res) => {
  res.json({ success: true, categories: CATEGORIES });
});

module.exports = router;
