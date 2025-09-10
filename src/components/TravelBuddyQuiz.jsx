import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Heart, MapPin, Users, Star, Camera, Calendar, Coffee, Mountain, Waves, Trees, Building2, Compass, User, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

const TravelBuddyQuiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [matchedBuddies, setMatchedBuddies] = useState([]);

  const questions = [
    {
      id: 'destination_type',
      title: 'What type of destination calls to your soul?',
      subtitle: 'Choose what excites you the most',
      type: 'single',
      options: [
        { id: 'mountains', label: 'Majestic Mountains', icon: <Mountain size={24} />, emoji: '🏔️', image: 'mountain-vista' },
        { id: 'beaches', label: 'Serene Beaches', icon: <Waves size={24} />, emoji: '🏖️', image: 'beach-sunset' },
        { id: 'forests', label: 'Dense Forests', icon: <Trees size={24} />, emoji: '🌲', image: 'forest-trail' },
        { id: 'cities', label: 'Vibrant Cities', icon: <Building2 size={24} />, emoji: '🏙️', image: 'city-lights' }

      ]
    },
    {
      id: 'travel_style',
      title: 'How do you like to explore?',
      subtitle: 'Your adventure style defines your journey',
      type: 'single',
      options: [
        { id: 'adventure', label: 'Adrenaline Rush', icon: <Compass size={24} />, emoji: '🧗‍♂️', image: 'adventure-sports' },
        { id: 'cultural', label: 'Cultural Immersion', icon: <Camera size={24} />, emoji: '🏛️', image: 'cultural-sites' },
        { id: 'relaxation', label: 'Peaceful Retreat', icon: <Coffee size={24} />, emoji: '🧘‍♀️', image: 'spa-relaxation' },
        { id: 'photography', label: 'Photo Expeditions', icon: <Camera size={24} />, emoji: '📸', image: 'photography-spots' }
      ]
    },
    {
      id: 'group_size',
      title: 'What\'s your ideal group vibe?',
      subtitle: 'The perfect number of travel companions',
      type: 'single',
      options: [
        { id: 'intimate', label: 'Intimate Group (2-4)', icon: <Users size={24} />, emoji: '👥', image: 'small-group' },
        { id: 'medium', label: 'Social Circle (5-8)', icon: <Users size={24} />, emoji: '👨‍👩‍👧‍👦', image: 'medium-group' },
        { id: 'large', label: 'Big Adventure (9+)', icon: <Users size={24} />, emoji: '🎉', image: 'large-group' },
        { id: 'solo_friendly', label: 'Solo + New Friends', icon: <User size={24} />, emoji: '👤', description: 'Travel solo but open to meeting people' },
      ]
    },
    {
      id: 'budget',
      title: 'What\'s your travel budget range?',
      subtitle: 'Let\'s find trips that match your comfort zone',
      type: 'single',
      options: [
        { id: 'budget', label: 'Budget Explorer (₹5K-15K)', icon: <Heart size={24} />, emoji: '💰', image: 'budget-travel' },
        { id: 'mid', label: 'Comfort Seeker (₹15K-30K)', icon: <Heart size={24} />, emoji: '🏨', image: 'mid-range-travel' },
        { id: 'premium', label: 'Premium Traveler (₹30K-50K)', icon: <Heart size={24} />, emoji: '💎', description: 'Higher comfort, unique experiences' },
        { id: 'luxury', label: 'Luxury Traveler (₹30K+)', icon: <Heart size={24} />, emoji: '✨', image: 'luxury-travel' }
      ]
    },
    {
      id: 'interests',
      title: 'What activities make your heart sing?',
      subtitle: 'Select all that excite you (multiple choices)',
      type: 'multiple',
      options: [
        { id: 'hiking', label: 'Hiking & Trekking', emoji: '🥾', image: 'hiking-trail' },
        { id: 'food', label: 'Food Adventures', emoji: '🍜', image: 'local-cuisine' },
        { id: 'nightlife', label: 'Nightlife & Parties', emoji: '🍸', image: 'nightlife-scene' },
        { id: 'wildlife', label: 'Wildlife Safari', emoji: '🦁', image: 'wildlife-safari' },
        { id: 'spiritual', label: 'Spiritual Journey', emoji: '🙏', image: 'temple-meditation' },
        { id: 'shopping', label: 'Shopping & Markets', emoji: '🛍️', image: 'local-markets' }
      ]
    }
  ];

  const travelBuddies = [
    {
      id: 1,
      name: 'Arjun Mehta',
      age: 28,
      location: 'Mumbai',
      avatar: '👨‍💻',
      interests: ['adventure', 'hiking', 'photography'],
      destinations: ['mountains', 'forests'],
      budget: 'mid',
      groupSize: 'medium',
      rating: 4.9,
      tripsCompleted: 12,
      bio: 'Adventure photographer who loves exploring hidden gems in the Western Ghats',
      matchPercentage: 95,
      commonInterests: ['Hiking & Trekking', 'Photography', 'Mountains'],
      nextTrip: 'Himachal Pradesh Trek',
      badges: ['📸 Photo Expert', '🏔️ Mountain Guide', '⭐ Super Host']
    },
    {
      id: 2,
      name: 'Priya Sharma',
      age: 25,
      location: 'Delhi',
      avatar: '👩‍🎨',
      interests: ['cultural', 'food', 'spiritual'],
      destinations: ['cities', 'cultural'],
      budget: 'budget',
      groupSize: 'intimate',
      rating: 4.8,
      tripsCompleted: 8,
      bio: 'Cultural enthusiast and foodie exploring India\'s rich heritage',
      matchPercentage: 89,
      commonInterests: ['Cultural Immersion', 'Food Adventures', 'Spiritual Journey'],
      nextTrip: 'Rajasthan Heritage Tour',
      badges: ['🍜 Food Guide', '🏛️ Culture Expert', '🙏 Spiritual Seeker']
    },
    {
      id: 3,
      name: 'Vikram Singh',
      age: 31,
      location: 'Bangalore',
      avatar: '👨‍🏫',
      interests: ['adventure', 'wildlife', 'photography'],
      destinations: ['forests', 'mountains'],
      budget: 'luxury',
      groupSize: 'medium',
      rating: 4.9,
      tripsCompleted: 15,
      bio: 'Wildlife photographer and adventure guide with 10+ years experience',
      matchPercentage: 92,
      commonInterests: ['Wildlife Safari', 'Adventure Sports', 'Photography'],
      nextTrip: 'Kerala Wildlife Expedition',
      badges: ['🦁 Wildlife Expert', '📷 Pro Photographer', '🌟 Trip Leader']
    },
    {
      id: 4,
      name: 'Ananya Reddy',
      age: 26,
      location: 'Hyderabad',
      avatar: '👩‍💼',
      interests: ['relaxation', 'beaches', 'yoga'],
      destinations: ['beaches', 'coastal'],
      budget: 'mid',
      groupSize: 'intimate',
      rating: 4.7,
      tripsCompleted: 6,
      bio: 'Wellness coach who loves beach retreats and mindful travel',
      matchPercentage: 87,
      commonInterests: ['Beach Relaxation', 'Wellness Retreats', 'Mindful Travel'],
      nextTrip: 'Goa Wellness Retreat',
      badges: ['🧘‍♀️ Yoga Instructor', '🌊 Beach Lover', '💆‍♀️ Wellness Guide']
    }
  ];

  const imageDatabase = {
    'mountain-vista': 'bg-gradient-to-br from-blue-600 to-purple-800',
    'beach-sunset': 'bg-gradient-to-br from-orange-400 to-pink-600',
    'forest-trail': 'bg-gradient-to-br from-green-600 to-teal-700',
    'city-lights': 'bg-gradient-to-br from-purple-600 to-blue-800',
    'adventure-sports': 'bg-gradient-to-br from-red-500 to-orange-600',
    'cultural-sites': 'bg-gradient-to-br from-amber-600 to-red-700',
    'spa-relaxation': 'bg-gradient-to-br from-green-400 to-blue-500',
    'photography-spots': 'bg-gradient-to-br from-pink-500 to-purple-600',
    'small-group': 'bg-gradient-to-br from-blue-400 to-indigo-600',
    'medium-group': 'bg-gradient-to-br from-green-400 to-blue-600',
    'large-group': 'bg-gradient-to-br from-orange-400 to-red-600',
    'budget-travel': 'bg-gradient-to-br from-yellow-400 to-orange-500',
    'mid-range-travel': 'bg-gradient-to-br from-blue-500 to-purple-600',
    'luxury-travel': 'bg-gradient-to-br from-purple-500 to-pink-600'
  };

  const handleAnswer = (questionId, answer) => {
    const newAnswers = { ...answers };

    if (questions[currentStep].type === 'multiple') {
      if (!newAnswers[questionId]) newAnswers[questionId] = [];

      const currentAnswers = newAnswers[questionId];
      if (currentAnswers.includes(answer)) {
        newAnswers[questionId] = currentAnswers.filter(a => a !== answer);
      } else {
        newAnswers[questionId] = [...currentAnswers, answer];
      }
    } else {
      newAnswers[questionId] = answer;

      // Add selected image
      const selectedOption = questions[currentStep].options.find(opt => opt.id === answer);
      if (selectedOption && selectedOption.image) {
        setSelectedImages(prev => [...prev, selectedOption.image]);
      }
    }

    setAnswers(newAnswers);
  };

  const nextStep = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateMatches();
      setShowResults(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const generateMatches = () => {
    // Simple matching algorithm based on user preferences
    const matches = travelBuddies.map(buddy => {
      let matchScore = 0;
      let commonInterests = [];

      // Check destination preference
      if (answers.destination_type && buddy.destinations.includes(answers.destination_type)) {
        matchScore += 25;
      }

      // Check travel style
      if (answers.travel_style && buddy.interests.includes(answers.travel_style)) {
        matchScore += 20;
        commonInterests.push(questions[1].options.find(opt => opt.id === answers.travel_style)?.label);
      }

      // Check budget compatibility
      if (answers.budget === buddy.budget) {
        matchScore += 15;
      }

      // Check group size preference
      if (answers.group_size === buddy.groupSize) {
        matchScore += 15;
      }

      // Check interests overlap
      if (answers.interests) {
        const overlapCount = answers.interests.filter(interest => 
          buddy.interests.includes(interest)
        ).length;
        matchScore += overlapCount * 5;
      }

      return {
        ...buddy,
        matchPercentage: Math.min(matchScore + Math.floor(Math.random() * 20), 98),
        commonInterests: commonInterests.slice(0, 3)
      };
    }).sort((a, b) => b.matchPercentage - a.matchPercentage);

    setMatchedBuddies(matches.slice(0, 3));
  };

  

 

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
    setSelectedImages([]);
    setMatchedBuddies([]);
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4">
              <CheckCircle size={20} />
              <span className="font-semibold">Perfect Matches Found!</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Your Travel Buddy Matches
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based on your preferences, we've found these amazing travel companions who share your passion for adventure!
            </p>
          </div>

          {/* Selected Preferences Visual */}
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center space-x-2">
              <Sparkles className="text-purple-600" />
              <span>Your Travel DNA</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {selectedImages.slice(0, 4).map((imageKey, index) => (
                <div key={index} className={`${imageDatabase[imageKey]} rounded-2xl h-32 flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  Your Vibe {index + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Matched Buddies */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {matchedBuddies.map((buddy, index) => (
              <div key={buddy.id} className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                {/* Match Badge */}
                <div className="relative">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6 text-white text-center">
                    <div className="text-4xl mb-2">{buddy.avatar}</div>
                    <div className="absolute top-4 right-4 bg-white text-green-600 px-3 py-1 rounded-full text-sm font-bold">
                      {buddy.matchPercentage}% Match
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">{buddy.name}</h3>
                      <p className="text-gray-600 flex items-center space-x-1">
                        <MapPin size={14} />
                        <span>{buddy.location} • {buddy.age} years</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-yellow-500 mb-1">
                        <Star size={16} className="fill-current" />
                        <span className="text-sm font-semibold text-gray-700">{buddy.rating}</span>
                      </div>
                      <p className="text-xs text-gray-500">{buddy.tripsCompleted} trips</p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{buddy.bio}</p>

                  {/* Common Interests */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Common Interests:</h4>
                    <div className="flex flex-wrap gap-2">
                      {buddy.commonInterests.slice(0, 2).map((interest, i) => (
                        <span key={i} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {buddy.badges.slice(0, 2).map((badge, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Next Trip */}
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-3 mb-4">
                    <p className="text-sm text-purple-800">
                      <span className="font-semibold">Next Trip:</span> {buddy.nextTrip}
                    </p>
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2">
                    <User size={18} />
                    <span>Connect Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="text-center space-y-4">
            <button
              onClick={resetQuiz}
              className="bg-gray-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-700 transition-colors mr-4"
            >
              Take Quiz Again
            </button>
            <button className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all">
              View All Matches
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
            Find Your Perfect Travel Buddy
          </h1>
          <p className="text-gray-600">
            Answer a few questions to discover travelers who match your vibe
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Step {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3">
              {currentQuestion.title}
            </h2>
            <p className="text-gray-600 text-lg">{currentQuestion.subtitle}</p>
          </div>

          {/* Options */}
          <div className={`grid gap-4 ${currentQuestion.type === 'multiple' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {currentQuestion.options.map((option) => {
              const isSelected = currentQuestion.type === 'multiple'
                ? answers[currentQuestion.id]?.includes(option.id)
                : answers[currentQuestion.id] === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(currentQuestion.id, option.id)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:scale-105 ${isSelected
                      ? 'border-blue-500 bg-blue-50 shadow-lg transform scale-105'
                      : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                    }`}
                >
                  <div className="flex items-center space-x-4 mb-3">
                    <div className={`p-3 rounded-full ${isSelected ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                      {option.icon || <span className="text-2xl">{option.emoji}</span>}
                    </div>
                    <div className="text-2xl">{option.emoji}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {option.label}
                  </h3>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${currentStep === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg'
              }`}
          >
            <ChevronLeft size={20} />
            <span>Previous</span>
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">
              {currentQuestion.type === 'multiple' ? 'Select all that apply' : 'Choose one option'}
            </p>
          </div>

          <button
            onClick={nextStep}
            disabled={!answers[currentQuestion.id] || (currentQuestion.type === 'multiple' && (!answers[currentQuestion.id] || answers[currentQuestion.id].length === 0))}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all ${!answers[currentQuestion.id] || (currentQuestion.type === 'multiple' && (!answers[currentQuestion.id] || answers[currentQuestion.id].length === 0))
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
              }`}
          >
            <span>{currentStep === questions.length - 1 ? 'Find My Buddies' : 'Next'}</span>
            {currentStep === questions.length - 1 ? <ArrowRight size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TravelBuddyQuiz;


