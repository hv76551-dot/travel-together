import React, { useState, useContext, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import DarkModeToggle from '../components/DarkModeToggle';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  useTheme,
  useMediaQuery,
  TextField,
  InputAdornment,
  Rating,
  Avatar,
  Paper,
  Chip,
  Snackbar,
  Alert,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { motion } from 'framer-motion';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import {
  ExploreOutlined,
  TrendingUp,
  Public,
  Search,
  LocationOn,
  DateRange,
  Person,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Favorite,
  Share,
  Add,
  Remove,
  PlayArrow,
  Pause,
  FlightTakeoff,
  Hotel,
  Restaurant,
  Notifications,
  Language,
  TravelExplore,
  Update,
  Star,
} from '@mui/icons-material';

const featuredDestinations = [
  {
    title: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    description: 'Experience the city of love and its iconic landmarks.',
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    title: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    description: 'Discover tropical paradise and rich cultural heritage.',
    images: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    title: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
    description: 'Immerse yourself in the blend of tradition and innovation.',
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  {
    title: 'Jaipur, India',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    description: 'Explore the Pink City\'s royal forts, palaces, and vibrant bazaars.',
    images: [
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
      '/images1recomendtions/newimages/newimages1/jaipur2.jpg',
      '/images1recomendtions/newimages/newimages1/jaipur3.jpg',
      '/images1recomendtions/newimages/newimages1/jaipur4.jpg',
      '/images1recomendtions/newimages/newimages1/download.jpeg'
    ]
  },
  {
    title: 'Goa, India',
    image: '/images1recomendtions/newimages/goa.jpeg',
    description: 'Relax on golden beaches, enjoy seafood and a lively culture.',
    images: [
      '/images1recomendtions/newimages/goa.jpeg',
      '/images1recomendtions/newimages/newimages1/goa.jpeg',
      '/images1recomendtions/newimages/newimages1/goa2.jpg',
      '/images1recomendtions/newimages/newimages1/goa3.jpg',
      '/images1recomendtions/newimages/newimages1/goa4.jpg'
    ]
  },
  {
    title: 'Kerala Backwaters, India',
    image: '/images1recomendtions/newimages/kerala.jpeg',
    description: 'Unwind on serene houseboats amid lush green landscapes.',
    images: [
      '/images1recomendtions/newimages/kerala.jpeg',
      '/images1recomendtions/newimages/newimages1/kerala.jpeg',
      '/images1recomendtions/newimages/newimages1/kerala2.jpg',
      '/images1recomendtions/newimages/newimages1/kerala3.jpg',
      '/images1recomendtions/newimages/newimages1/kerala4.jpg'
    ]
  },
  {
    title: 'Bengaluru, Karnataka',
    image: '/images1recomendtions/newimages/bangalore.jpeg',
    description: 'The Garden City with vibrant tech hubs, cafes, and parks.',
    images: [
      '/images1recomendtions/newimages/bangalore.jpeg',
      '/images1recomendtions/newimages/newimages1/bangalore.jpeg',
      '/images1recomendtions/newimages/newimages1/bangalore2.jpg',
      '/images1recomendtions/newimages/newimages1/bangalore3.jpg',
      '/images1recomendtions/newimages/newimages1/bangalore4.jpg'
    ]
  },
  {
    title: 'Hampi, Karnataka',
    image: '/images1recomendtions/newimages/hampi.jpg',
    description: 'UNESCO ruins, boulder-strewn landscapes, and living heritage.',
    images: [
      '/images1recomendtions/newimages/hampi.jpg',
      '/images1recomendtions/newimages/newimages1/hampi.jpg',
      '/images1recomendtions/newimages/newimages1/hampi2.jpg',
      '/images1recomendtions/newimages/newimages1/hampi3.jpg',
      '/images1recomendtions/newimages/newimages1/hampi4.jpg'
    ]
  },
  {
    title: 'Coorg (Kodagu), Karnataka',
    image: '/images1recomendtions/newimages/coorg.jpeg',
    description: 'Coffee estates, misty hills, and serene waterfalls.',
    images: [
      '/images1recomendtions/newimages/coorg.jpeg',
      '/images1recomendtions/newimages/newimages1/coorg.jpeg'
    ]
  },
  {
    title: 'Mysuru, Karnataka',
    image: '/images1recomendtions/newimages/mysuru.jpeg',
    description: 'Majestic palaces, royal heritage, and famed Dasara festivities.',
    images: [
      '/images1recomendtions/newimages/mysuru.jpeg',
      '/images1recomendtions/newimages/newimages1/mysuru.jpeg',
      '/images1recomendtions/newimages/newimages1/mysuru2.jpg',
      '/images1recomendtions/newimages/newimages1/mysuru3.jpg',
      '/images1recomendtions/newimages/newimages1/mysuru4.jpg'
    ]
  },
  {
    title: 'Gokarna, Karnataka',
    image: '/images1recomendtions/newimages/gokarna.jpg',
    description: 'Laid-back beaches, temple town vibes, and scenic treks.',
    images: [
      '/images1recomendtions/newimages/gokarna.jpg',
      '/images1recomendtions/newimages/newimages1/gokarna.jpg',
      '/images1recomendtions/newimages/newimages1/gokarna2.jpg',
      '/images1recomendtions/newimages/newimages1/gokarna3.jpg'
    ]
  },
  {
    title: 'Jog Falls, Karnataka',
    image: '/images1recomendtions/newimages/jog.jpeg',
    description: 'One of India\'s highest waterfalls amidst lush Western Ghats.',
    images: [
      '/images1recomendtions/newimages/jog.jpeg',
      '/images1recomendtions/newimages/newimages1/jog.jpeg',
      '/images1recomendtions/newimages/newimages1/jog2.jpg',
      '/images1recomendtions/newimages/newimages1/jog3.jpg',
      '/images1recomendtions/newimages/newimages1/jog4.jpg'
    ]
  },
];

const popularDestinations = [
  'New York', 'London', 'Dubai', 'Singapore', 'Rome', 'Barcelona', 'Sydney', 'Bangkok'
];

const testimonials = [
  {
    name: 'Shivaji S',
    avatar: '/testimonials/shivaji.jpg',
    rating: 5,
    comment: 'The best travel planning experience I\'ve ever had. The AI recommendations were spot on!',
    destination: 'Paris, France'
  },
  {
    name: 'Pavan',
    avatar: '/testimonials/pavan.jpg',
    rating: 5,
    comment: 'Made planning our family vacation so much easier. Highly recommended!',
    destination: 'Tokyo, Japan'
  },
  {
    name: 'Vidya Shree',
    avatar: '/testimonials/vidya.jpg',
    rating: 4,
    comment: 'Great features and user-friendly interface. Saved us so much time!',
    destination: 'Barcelona, Spain'
  },
  {
    name:'kaushik',
    avatar:'/testimonials/picture1.png',
    rating:5,
    comment:'Great features and user-friendly interface. Saved us so much time!',
    destination:'Barcelona, Spain'

  }
];

const AnimatedBackground = () => {
  return (
    <Box 
      sx={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 0,
        bgcolor: 'black',
        '@keyframes gradient': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' }
        },
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        '@keyframes movePattern': {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '100%': { transform: 'translate(100px, 100px) rotate(360deg)' }
        },
        '@keyframes pulse': {
          '0%, 100%': { opacity: 0.3 },
          '50%': { opacity: 0.6 }
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradient 20s ease infinite',
          opacity: 0.9,
          zIndex: 1
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          animation: 'pulse 4s ease-in-out infinite',
          zIndex: 2
        }
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\' fill=\'%23ffffff\' fill-opacity=\'0.15\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
          opacity: 0.4,
          animation: 'movePattern 40s linear infinite',
          zIndex: 1
        }}
      />
    </Box>
  );
};

const Home = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [email, setEmail] = useState('');
  const [searchParams, setSearchParams] = useState({
    destination: '',
    date: null,
    travelers: 1,
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [favorites, setFavorites] = useState({});
  const [travelersAnchorEl, setTravelersAnchorEl] = useState(null);
  const [featureDialog, setFeatureDialog] = useState({
    open: false,
    title: '',
    content: null
  });

  // Featured Destinations - show all
  const pageDestinations = featuredDestinations;

  // Destination gallery dialog
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const openGallery = (destination) => {
    setSelectedDestination(destination);
    setGalleryIndex(0);
    setGalleryOpen(true);
  };
  const closeGallery = () => setGalleryOpen(false);
  const nextGalleryImg = () => {
    if (!selectedDestination?.images?.length) return;
    setGalleryIndex((i) => (i + 1) % selectedDestination.images.length);
  };
  const prevGalleryImg = () => {
    if (!selectedDestination?.images?.length) return;
    setGalleryIndex((i) => (i - 1 + selectedDestination.images.length) % selectedDestination.images.length);
  };

  const handleButtonClick = (path) => {
    if (!user) {
      setSnackbar({
        open: true,
        message: 'Please sign in to access this feature',
        severity: 'info',
      });
      navigate('/signin');
      return;
    }
    navigate(path);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setSnackbar({
        open: true,
        message: 'Please enter your email address',
        severity: 'error',
      });
      return;
    }
    setSnackbar({
      open: true,
      message: 'Successfully subscribed to newsletter!',
      severity: 'success',
    });
    setEmail('');
  };

  const handleSearch = () => {
    if (!searchParams.destination) {
      setSnackbar({
        open: true,
        message: 'Please enter a destination',
        severity: 'error'
      });
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      sessionStorage.setItem('pendingSearch', JSON.stringify(searchParams));
      navigate('/signin');
      return;
    }

    navigate('/trips', {
      state: {
        prefillBooking: {
          to: searchParams.destination,
          from: '',
          startDate: searchParams.date,
          travelers: searchParams.travelers,
          transportMode: 'flight',
          accommodation: 'hotel'
        }
      }
    });
  };

  const handleFavorite = (destinationTitle) => {
    setFavorites(prev => ({
      ...prev,
      [destinationTitle]: !prev[destinationTitle]
    }));
    setSnackbar({
      open: true,
      message: `${favorites[destinationTitle] ? 'Removed from' : 'Added to'} favorites!`,
      severity: 'success',
    });
  };

  const handleTravelersClick = (event) => {
    setTravelersAnchorEl(event.currentTarget);
  };

  const handleTravelersClose = () => {
    setTravelersAnchorEl(null);
  };

  const adjustTravelers = (amount) => {
    const newValue = Math.max(1, Math.min(10, searchParams.travelers + amount));
    setSearchParams(prev => ({ ...prev, travelers: newValue }));
  };

  const handleFeatureClick = (feature) => {
    let dialogContent = null;
    
    switch (feature) {
      case 'planning':
        dialogContent = (
          <List>
            <ListItem>
              <ListItemIcon><FlightTakeoff /></ListItemIcon>
              <ListItemText 
                primary="AI Trip Planner" 
                secondary="Get personalized itineraries based on your preferences and travel style"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><Hotel /></ListItemIcon>
              <ListItemText 
                primary="Accommodation Finder" 
                secondary="Find and book the perfect places to stay within your budget"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><Restaurant /></ListItemIcon>
              <ListItemText 
                primary="Local Experience Recommendations" 
                secondary="Discover hidden gems and local favorites at your destination"
              />
            </ListItem>
          </List>
        );
        break;

      case 'updates':
        dialogContent = (
          <List>
            <ListItem>
              <ListItemIcon><Notifications /></ListItemIcon>
              <ListItemText 
                primary="Travel Alerts" 
                secondary="Receive instant notifications about flight changes, weather alerts, and travel advisories"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><Language /></ListItemIcon>
              <ListItemText 
                primary="Local Updates" 
                secondary="Stay informed about local events, festivals, and cultural activities"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><Update /></ListItemIcon>
              <ListItemText 
                primary="Price Tracking" 
                secondary="Get alerts when prices drop for flights, hotels, and activities"
              />
            </ListItem>
          </List>
        );
        break;

      case 'coverage':
        dialogContent = (
          <List>
            <ListItem>
              <ListItemIcon><Public /></ListItemIcon>
              <ListItemText 
                primary="Worldwide Destinations" 
                secondary="Access information about destinations across all continents"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><TravelExplore /></ListItemIcon>
              <ListItemText 
                primary="Local Partnerships" 
                secondary="Connect with verified local tour operators and service providers"
              />
            </ListItem>
            <ListItem>
              <ListItemIcon><Language /></ListItemIcon>
              <ListItemText 
                primary="Multi-language Support" 
                secondary="Get assistance in multiple languages for a seamless travel experience"
              />
            </ListItem>
          </List>
        );
        break;
    }

    setFeatureDialog({
      open: true,
      title: feature === 'planning' ? 'Smart Planning Features' :
             feature === 'updates' ? 'Real-time Updates Features' :
             'Global Coverage Features',
      content: dialogContent
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Box sx={{ overflow: 'hidden', scrollBehavior: 'smooth' }}>
      {/* Hero Section with Advanced Animated Background */}
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          color: 'white',
        }}
      >
        <AnimatedBackground />
        <Container 
          maxWidth="lg" 
          sx={{ 
            position: 'relative',
            zIndex: 3,
            pt: { xs: 8, md: 0 }
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
              >
                <Typography 
                  variant={isMobile ? 'h3' : 'h2'} 
                  component="h1" 
                  gutterBottom
                  sx={{ 
                    fontWeight: 800,
                    textShadow: '0 4px 20px rgba(0,0,0,0.3)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2
                  }}
                >
                  Your Next Adventure Starts Here
                </Typography>
                <Typography 
                  variant="h6" 
                  paragraph
                  sx={{ 
                    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                    mb: 4,
                    fontWeight: 400,
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.95)'
                  }}
                >
                  Plan, explore, and create unforgettable travel experiences with our intelligent travel companion.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => handleButtonClick('/explore')}
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      px: 5,
                      py: 1.8,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: '50px',
                      textTransform: 'none',
                      boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 12px 32px rgba(102, 126, 234, 0.6)',
                      },
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    Explore Now
                  </Button>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => handleButtonClick('/trips')}
                    sx={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      color: 'white',
                      px: 5,
                      py: 1.8,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: '50px',
                      textTransform: 'none',
                      boxShadow: '0 8px 24px rgba(240, 147, 251, 0.4)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 12px 32px rgba(240, 147, 251, 0.6)',
                      },
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    Start Planning
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => handleButtonClick('/about')}
                    sx={{
                      borderColor: 'rgba(255,255,255,0.8)',
                      borderWidth: 2,
                      color: 'white',
                      px: 5,
                      py: 1.8,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: '50px',
                      textTransform: 'none',
                      backdropFilter: 'blur(10px)',
                      background: 'rgba(255,255,255,0.1)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                      '&:hover': {
                        borderColor: 'white',
                        background: 'rgba(255,255,255,0.2)',
                        transform: 'translateY(-3px)',
                        boxShadow: '0 12px 32px rgba(255,255,255,0.3)',
                      },
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    Learn More
                  </Button>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Advanced Search Section with Glassmorphism */}
      <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Paper 
            elevation={0}
            sx={{ 
              p: 4, 
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 24px 70px rgba(0,0,0,0.2)',
                transform: 'translateY(-4px)',
              }
            }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  placeholder="Where to?"
                  value={searchParams.destination}
                  onChange={(e) => setSearchParams(prev => ({ ...prev, destination: e.target.value }))}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationOn sx={{ color: '#667eea', fontSize: 28 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: 'white',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
                      },
                      '&.Mui-focused': {
                        boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)',
                      }
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    value={searchParams.date}
                    onChange={(newDate) => setSearchParams(prev => ({ ...prev, date: newDate }))}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        placeholder: "When?",
                        InputProps: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <DateRange sx={{ color: '#667eea', fontSize: 28 }} />
                            </InputAdornment>
                          ),
                        },
                        sx: {
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 3,
                            backgroundColor: 'white',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
                            },
                            '&.Mui-focused': {
                              boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)',
                            }
                          }
                        }
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  placeholder="Travelers"
                  value={`${searchParams.travelers} Traveler${searchParams.travelers > 1 ? 's' : ''}`}
                  onClick={handleTravelersClick}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: '#667eea', fontSize: 28 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      backgroundColor: 'white',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
                      }
                    }
                  }}
                />
                <Menu
                  anchorEl={travelersAnchorEl}
                  open={Boolean(travelersAnchorEl)}
                  onClose={handleTravelersClose}
                  PaperProps={{
                    sx: {
                      borderRadius: 2,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                      mt: 1
                    }
                  }}
                >
                  <MenuItem sx={{ '&:hover': { bgcolor: 'transparent' } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 2 }}>
                      <IconButton 
                        size="small" 
                        onClick={() => adjustTravelers(-1)}
                        sx={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                          }
                        }}
                      >
                        <Remove />
                      </IconButton>
                      <Typography sx={{ minWidth: 30, textAlign: 'center', fontWeight: 600 }}>
                        {searchParams.travelers}
                      </Typography>
                      <IconButton 
                        size="small" 
                        onClick={() => adjustTravelers(1)}
                        sx={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                          }
                        }}
                      >
                        <Add />
                      </IconButton>
                    </Box>
                  </MenuItem>
                </Menu>
              </Grid>
              <Grid item xs={12} md={3}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{ 
                    height: '100%',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: 3,
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    textTransform: 'none',
                    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                      boxShadow: '0 6px 16px rgba(102, 126, 234, 0.4)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                  startIcon={<Search />}
                  onClick={handleSearch}
                >
                  Search
                </Button>
              </Grid>
            </Grid>
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: 'text.secondary' }}>
                Popular Destinations:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1.5 }}>
                {popularDestinations.map((dest) => (
                  <Chip
                    key={dest}
                    label={dest}
                    onClick={() => {
                      setSearchParams(prev => ({ ...prev, destination: dest }));
                    }}
                    sx={{
                      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                      border: '1px solid rgba(102, 126, 234, 0.3)',
                      fontWeight: 500,
                      transition: 'all 0.3s ease',
                      '&:hover': { 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
                      },
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Paper>
        </motion.div>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Typography 
            variant="h3" 
            align="center" 
            gutterBottom 
            sx={{ 
              fontWeight: 700, 
              mb: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Why Choose Us
          </Typography>
          <Typography 
            variant="h6" 
            align="center" 
            color="text.secondary" 
            sx={{ mb: 6, fontWeight: 400 }}
          >
            Discover the features that make travel planning effortless
          </Typography>
          <Grid container spacing={4}>
            {[
              { icon: <ExploreOutlined />, title: 'Smart Planning', desc: 'AI-powered recommendations for your perfect trip', feature: 'planning', img: '/home/smart planning.jpg' },
              { icon: <TrendingUp />, title: 'Real-time Updates', desc: 'Stay informed with live travel information', feature: 'updates', img: '/home/real time.png' },
              { icon: <Public />, title: 'Global Coverage', desc: 'Explore destinations worldwide', feature: 'coverage', img: '/home/global coverage.png' }
            ].map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div variants={itemVariants}>
                  <Box
                    textAlign="center"
                    component={motion.div}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    onClick={() => handleFeatureClick(feature.feature)}
                    sx={{
                      cursor: 'pointer',
                      p: 4,
                      borderRadius: 4,
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,240,255,0.9) 100%)',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid transparent',
                      backgroundClip: 'padding-box',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        boxShadow: '0 20px 50px rgba(102, 126, 234, 0.25)',
                        border: '2px solid rgba(102, 126, 234, 0.3)',
                        transform: 'translateY(-8px)',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        opacity: 0,
                        transition: 'opacity 0.4s ease',
                        zIndex: -1,
                      },
                      '&:hover::before': {
                        opacity: 0.05,
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                      <Box
                        sx={{
                          width: 180,
                          height: 180,
                          borderRadius: 3,
                          overflow: 'hidden',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.05)',
                            boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
                          }
                        }}
                      >
                        <img 
                          src={feature.img} 
                          alt={feature.title} 
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover'
                          }} 
                        />
                      </Box>
                    </Box>
                    <Box 
                      sx={{ 
                        fontSize: 60, 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 2,
                        display: 'flex',
                        justifyContent: 'center'
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                      {feature.desc}
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{
                        borderColor: '#667eea',
                        color: '#667eea',
                        borderRadius: 3,
                        px: 3,
                        fontWeight: 600,
                        textTransform: 'none',
                        '&:hover': {
                          borderColor: '#764ba2',
                          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                        }
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFeatureClick(feature.feature);
                      }}
                    >
                      Learn More
                    </Button>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Feature Dialog */}
      <Dialog
        open={featureDialog.open}
        onClose={() => setFeatureDialog({ ...featureDialog, open: false })}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          pb: 2,
          fontWeight: 700
        }}>
          {featureDialog.title}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {featureDialog.content}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setFeatureDialog({ ...featureDialog, open: false })}
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              textTransform: 'none'
            }}
          >
            Close
          </Button>
          <Button
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: 3,
              px: 3,
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              }
            }}
            onClick={() => {
              setFeatureDialog({ ...featureDialog, open: false });
              if (!user) {
                setSnackbar({
                  open: true,
                  message: 'Please sign in to access these features',
                  severity: 'info'
                });
                navigate('/signin');
              } else {
                navigate('/explore');
              }
            }}
          >
            Try Now
          </Button>
        </DialogActions>
      </Dialog>

      {/* Featured Destinations */}
      <Box sx={{ bgcolor: 'grey.50', py: 10 }}>
        <Container maxWidth="lg">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Typography 
              variant="h3" 
              align="center" 
              gutterBottom 
              sx={{ 
                fontWeight: 700, 
                mb: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Featured Destinations
            </Typography>
            <Typography 
              variant="h6" 
              align="center" 
              color="text.secondary" 
              sx={{ mb: 6, fontWeight: 400 }}
            >
              Handpicked destinations for your next adventure
            </Typography>
            <Grid container spacing={4}>
              {pageDestinations.map((destination) => (
                <Grid item key={destination.title} xs={12} md={4}>
                  <motion.div variants={itemVariants}>
                    <Card
                      elevation={0}
                      component={motion.div}
                      whileHover={{ y: -10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      sx={{
                        borderRadius: 4,
                        overflow: 'hidden',
                        position: 'relative',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
                          '& .destination-image': {
                            transform: 'scale(1.1)',
                          },
                          '& .image-overlay': {
                            opacity: 1,
                          }
                        }
                      }}
                    >
                      <Box sx={{ 
                        position: 'relative',
                        overflow: 'hidden',
                        height: 240
                      }}>
                        <CardMedia
                          component="img"
                          height="240"
                          image={destination.image}
                          alt={destination.title}
                          className="destination-image"
                          sx={{
                            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                          }}
                        />
                        <Box
                          className="image-overlay"
                          sx={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 100%)',
                            opacity: 0,
                            transition: 'opacity 0.4s ease',
                          }}
                        />
                      </Box>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 700, mb: 0 }}>
                            {destination.title}
                          </Typography>
                          <Box>
                            <Tooltip title="Add to favorites">
                              <IconButton
                                onClick={() => handleFavorite(destination.title)}
                                sx={{
                                  color: favorites[destination.title] ? '#f5576c' : 'text.secondary',
                                  transition: 'all 0.3s ease',
                                  '&:hover': {
                                    color: '#f5576c',
                                    transform: 'scale(1.2)',
                                  }
                                }}
                              >
                                <Favorite />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Share">
                              <IconButton
                                sx={{
                                  color: 'text.secondary',
                                  transition: 'all 0.3s ease',
                                  '&:hover': {
                                    color: '#667eea',
                                    transform: 'scale(1.2)',
                                  }
                                }}
                              >
                                <Share />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {destination.description}
                        </Typography>
                        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                          <Button size="small" variant="outlined" onClick={() => openGallery(destination)} sx={{ textTransform: 'none' }}>
                            View Photos
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* Destination Gallery Dialog */}
      <Dialog open={galleryOpen} onClose={closeGallery} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">{selectedDestination?.title}</Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 0 }}>
          <Box sx={{ position: 'relative', bgcolor: 'black' }}>
            {selectedDestination?.images?.length ? (
              <CardMedia
                component="img"
                image={selectedDestination.images[galleryIndex]}
                alt={selectedDestination.title}
                sx={{ maxHeight: 520, width: '100%', objectFit: 'cover' }}
              />
            ) : null}
            <Box sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)' }}>
              <Button variant="contained" size="small" onClick={prevGalleryImg} sx={{ textTransform: 'none' }}>Prev</Button>
            </Box>
            <Box sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)' }}>
              <Button variant="contained" size="small" onClick={nextGalleryImg} sx={{ textTransform: 'none' }}>Next</Button>
            </Box>
            {selectedDestination?.images?.length ? (
              <Box sx={{ position: 'absolute', bottom: 8, width: '100%', display: 'flex', justifyContent: 'center', gap: 1 }}>
                {selectedDestination.images.map((_, idx) => (
                  <Box key={idx} sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: idx === galleryIndex ? 'primary.main' : 'grey.500' }} />
                ))}
              </Box>
            ) : null}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeGallery} sx={{ textTransform: 'none' }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Testimonials Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography 
          variant="h3" 
          align="center" 
          gutterBottom 
          sx={{ 
            fontWeight: 700, 
            mb: 2,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          What Our Travelers Say
        </Typography>
        <Typography 
          variant="h6" 
          align="center" 
          color="text.secondary" 
          sx={{ mb: 6, fontWeight: 400 }}
        >
          Real experiences from real travelers
        </Typography>
        <Grid container spacing={4}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={testimonial.name}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card 
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(245,247,255,0.95) 100%)',
                    border: '1px solid rgba(102, 126, 234, 0.1)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                    transition: 'all 0.4s ease',
                    height: '100%',
                    '&:hover': {
                      boxShadow: '0 15px 40px rgba(102, 126, 234, 0.2)',
                      transform: 'translateY(-5px)',
                    }
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Avatar
                        src={testimonial.avatar}
                        sx={{ 
                          width: 70, 
                          height: 70, 
                          mr: 2,
                          border: '3px solid',
                          borderColor: 'rgba(102, 126, 234, 0.2)'
                        }}
                      />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {testimonial.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {testimonial.destination}
                        </Typography>
                      </Box>
                    </Box>
                    <Rating 
                      value={testimonial.rating} 
                      readOnly 
                      sx={{ 
                        mb: 2,
                        '& .MuiRating-iconFilled': {
                          color: '#f5576c'
                        }
                      }} 
                    />
                    <Typography variant="body1" sx={{ lineHeight: 1.7, fontStyle: 'italic' }}>
                      "{testimonial.comment}"
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Newsletter Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white', 
        py: 10,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3,
        }
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
                Get Travel Updates
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 400, opacity: 0.95 }}>
                Subscribe to our newsletter and never miss out on exclusive deals and travel tips.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <form onSubmit={handleSubscribe}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      sx={{
                        bgcolor: 'white',
                        borderRadius: 3,
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': { borderColor: 'transparent' },
                          '&:hover fieldset': { borderColor: 'transparent' },
                          '&.Mui-focused fieldset': { borderColor: 'transparent' },
                          borderRadius: 3,
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Button
                      variant="contained"
                      fullWidth
                      size="large"
                      sx={{ 
                        height: '100%',
                        background: 'white',
                        color: '#667eea',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        textTransform: 'none',
                        borderRadius: 3,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        '&:hover': {
                          background: 'rgba(255,255,255,0.95)',
                          boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                      onClick={handleSubscribe}
                    >
                      Subscribe
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: 'grey.900', color: 'white', py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                TravelApp
              </Typography>
              <Typography variant="body2" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.7 }}>
                Your intelligent travel companion for creating unforgettable experiences.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                {[
                  { icon: <Facebook />, color: '#1877f2' },
                  { icon: <Twitter />, color: '#1da1f2' },
                  { icon: <Instagram />, color: '#e4405f' },
                  { icon: <LinkedIn />, color: '#0077b5' }
                ].map((social, index) => (
                  <IconButton
                    key={index}
                    sx={{
                      color: 'white',
                      bgcolor: 'rgba(255,255,255,0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: social.color,
                        transform: 'translateY(-3px)',
                      }
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Box>
            </Grid>
            <Grid item xs={12} md={2}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Company
              </Typography>
              {['About Us', 'Careers', 'Press', 'Blog'].map((item) => (
                <Typography 
                  key={item}
                  variant="body2" 
                  paragraph 
                  sx={{ 
                    opacity: 0.8,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      opacity: 1,
                      paddingLeft: 1,
                      color: '#667eea'
                    }
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Grid>
            <Grid item xs={12} md={2}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Support
              </Typography>
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <Typography 
                  key={item}
                  variant="body2" 
                  paragraph 
                  sx={{ 
                    opacity: 0.8,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      opacity: 1,
                      paddingLeft: 1,
                      color: '#667eea'
                    }
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                Download Our App
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box
                  component="img"
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  sx={{ 
                    height: 45,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    }
                  }}
                />
                <Box
                  component="img"
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  sx={{ 
                    height: 45,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    }
                  }}
                />
              </Box>
            </Grid>
          </Grid>
          <Box 
            sx={{ 
              mt: 6, 
              pt: 4, 
              borderTop: '1px solid rgba(255,255,255,0.1)',
              textAlign: 'center'
            }}
          >
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              © {new Date().getFullYear()} TravelApp. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ 
            width: '100%',
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      {/* Dark Mode Toggle */}
      <DarkModeToggle />
    </Box>
  );
};

export default Home;