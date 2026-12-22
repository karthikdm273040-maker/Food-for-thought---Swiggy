import type {
  AmbassadorProfile,
  CampusDropPoint,
  CampusFriendActivity,
} from '../types/campus';

export const CAMPUS_DROP_POINTS: CampusDropPoint[] = [
  'Academic Block, Great Lakes',
  'Hostel Block A, Great Lakes',
  'Hostel Block B, Great Lakes',
  'Management Library, Great Lakes',
  'Dining & Sports Quad, Great Lakes',
];

export const FRIEND_ACTIVITIES: CampusFriendActivity[] = [
  {
    id: 'fa-1',
    studentName: 'Aarav M.',
    cohort: 'PGDM ’27',
    dishName: 'Hyderabadi Chicken Dum Biryani',
    restaurantName: 'ECR Dum Biryani House',
    timeAgo: '14m ago',
    consentGranted: true,
    category: 'Biryani',
  },
  {
    id: 'fa-2',
    studentName: 'Sneha R.',
    cohort: 'PGPM ’26',
    dishName: 'Paneer Tikka Quinoa Power Bowl',
    restaurantName: 'GreenFork Salad & Bowls',
    timeAgo: '28m ago',
    consentGranted: true,
    category: 'Bowls',
  },
  {
    id: 'fa-3',
    studentName: 'Karthik V.',
    cohort: 'PGDM ’27',
    dishName: 'Ghee Podi Masala Dosa',
    restaurantName: 'Mamalla Bhavan Veg',
    timeAgo: '42m ago',
    consentGranted: true,
    category: 'South Indian',
  },
  {
    id: 'fa-4',
    studentName: 'Priya N.',
    cohort: 'PGPM ’26',
    dishName: 'Wood-Fired Margherita Pizza',
    restaurantName: 'Gecko Shore Cafe',
    timeAgo: '1h ago',
    consentGranted: false, // Hidden unless consent is active
    category: 'Pizza',
  },
];

export const POPULAR_CAMPUS_ORDERS = [
  {
    id: 'pop-1',
    dishName: 'Hyderabadi Chicken Dum Biryani',
    restaurantName: 'ECR Dum Biryani House',
    campusOrdersThisWeek: 48,
    tag: 'Top Hostel Pick',
  },
  {
    id: 'pop-2',
    dishName: 'Homestyle Veg Unlimited Meal Box',
    restaurantName: 'Manamai Kitchen & Mess',
    campusOrdersThisWeek: 39,
    tag: 'Lunch Pre-book Favourite',
  },
  {
    id: 'pop-3',
    dishName: 'Ghee Podi Masala Dosa',
    restaurantName: 'Mamalla Bhavan Veg',
    campusOrdersThisWeek: 31,
    tag: 'Evening Study Break',
  },
];

export const AMBASSADOR_DATA: AmbassadorProfile = {
  name: 'Rohan Iyer',
  cohort: 'PGDM ’27 • Great Lakes Chennai',
  referralCode: 'GLIM-ROHAN27',
  referralsCount: 34,
  activeCampusPeers: 28,
  campaignsJoined: 4,
  pointsEarned: 1850,
  tier: 'Campus Lead (Illustrative)',
  rewards: [
    { title: 'Zero Delivery Fee Pass (30 Days)', status: 'Unlocked', progress: '25 / 25 referrals' },
    { title: 'Instamart Study Night Hamper', status: 'Unlocked', progress: '3 / 3 campaigns' },
    { title: 'Swiggy Campus Merch Kit', status: 'In Progress', progress: '34 / 40 referrals' },
  ],
  campaigns: [
    {
      id: 'cmp-1',
      title: 'Zero-Waste Hostel Week (Food Rescue)',
      dates: 'Dec 10 – Dec 17',
      participation: '19 peers rescued 1+ meal',
    },
    {
      id: 'cmp-2',
      title: 'Lunch Batch Pre-booking Kickoff',
      dates: 'Dec 18 – Dec 24',
      participation: '24 peers joined batch pool',
    },
  ],
};
