'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDumbbell, faPlay, faClock, faFire, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import Layout from '../../../components/Layout';

interface MuscleGroup {
  id: string;
  name: string;
  exercises: string[];
  benefits: string[];
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  svgPath: string;
}

const muscleGroups: MuscleGroup[] = [
  {
    id: 'shoulders',
    name: 'Shoulders',
    exercises: ['Shoulder Press', 'Lateral Raises', 'Front Raises', 'Rear Delt Flyes'],
    benefits: ['Better shoulder mobility', 'Injury prevention', 'V-taper physique'],
    duration: '30-45 mins',
    difficulty: 'Beginner',
    description: 'Develop strong, rounded shoulders that improve your overall physique and functional strength.',
    svgPath: 'M80,60 L120,80 L150,50 L120,20 L80,40 Z M280,60 L320,40 L350,20 L320,50 L280,80 Z'
  },
  {
    id: 'chest',
    name: 'Chest',
    exercises: ['Bench Press', 'Push-ups', 'Dumbbell Flyes', 'Chest Dips'],
    benefits: ['Upper body strength', 'Improved posture', 'Enhanced athletic performance'],
    duration: '45-60 mins',
    difficulty: 'Intermediate',
    description: 'Build a powerful chest with targeted exercises that enhance upper body strength and definition.',
    svgPath: 'M150,80 L250,80 L280,120 L250,160 L150,160 L120,120 Z'
  },
  {
    id: 'arms',
    name: 'Arms',
    exercises: ['Bicep Curls', 'Tricep Dips', 'Hammer Curls', 'Close-Grip Push-ups'],
    benefits: ['Increased arm strength', 'Better grip strength', 'Functional fitness'],
    duration: '30-40 mins',
    difficulty: 'Beginner',
    description: 'Sculpt powerful arms with exercises targeting both biceps and triceps for complete development.',
    svgPath: 'M50,100 L80,120 L80,200 L50,220 L30,200 L30,120 Z M350,100 L380,120 L380,200 L350,220 L330,200 L330,120 Z'
  },
  {
    id: 'back',
    name: 'Back',
    exercises: ['Pull-ups', 'Rows', 'Lat Pulldowns', 'Face Pulls'],
    benefits: ['Better posture', 'Reduced back pain', 'V-taper physique'],
    duration: '45-60 mins',
    difficulty: 'Intermediate',
    description: 'Develop a strong, wide back that improves posture and creates an impressive physique.',
    svgPath: 'M140,90 L260,90 L280,140 L260,190 L140,190 L120,140 Z'
  },
  {
    id: 'core',
    name: 'Core',
    exercises: ['Planks', 'Russian Twists', 'Bicycle Crunches', 'Dead Bug'],
    benefits: ['Core stability', 'Better posture', 'Lower back protection'],
    duration: '20-30 mins',
    difficulty: 'Intermediate',
    description: 'Strengthen your core for better stability, posture, and overall athletic performance.',
    svgPath: 'M150,180 L250,180 L270,240 L250,300 L150,300 L130,240 Z'
  },
  {
    id: 'legs',
    name: 'Legs',
    exercises: ['Squats', 'Lunges', 'Deadlifts', 'Calf Raises'],
    benefits: ['Lower body power', 'Better balance', 'Increased metabolism'],
    duration: '60-75 mins',
    difficulty: 'Advanced',
    description: 'Build powerful legs that form the foundation of your strength and athletic performance.',
    svgPath: 'M120,320 L160,320 L170,450 L150,480 L130,450 Z M240,320 L280,320 L290,450 L270,480 L250,450 Z'
  }
];

export default function InteractiveTrainingPage() {
  const [selectedMuscle, setSelectedMuscle] = useState<string>('shoulders');
  const [hoveredMuscle, setHoveredMuscle] = useState<string>('');
  const svgRef = useRef<SVGSVGElement>(null);
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Scroll to section when muscle is clicked
  const scrollToMuscle = (muscleId: string) => {
    const section = sectionsRef.current[muscleId];
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const getMuscleFill = (muscleId: string) => {
    if (selectedMuscle === muscleId) return '#ef4444';
    if (hoveredMuscle === muscleId) return '#f97316';
    return '#374151';
  };

  const getMuscleStroke = (muscleId: string) => {
    if (selectedMuscle === muscleId || hoveredMuscle === muscleId) return '#fff';
    return '#6b7280';
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-900/50">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ef4444%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-100 to-red-300 bg-clip-text text-transparent"
          >
            INTERACTIVE TRAINING
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl mb-8 text-gray-300 font-light"
          >
            Click on body parts to explore <span className="text-red-400 font-semibold">targeted workouts</span>
          </motion.p>
        </div>
      </section>

      {/* Interactive Body Diagram */}
      <section className="bg-gradient-to-b from-black to-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Left: Sticky SVG Body Diagram */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:items-center"
            >
              <div className="w-full p-6 lg:p-8">
                <h2 className="text-2xl lg:text-3xl font-black mb-6 lg:mb-8 text-center bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                  MUSCLE GROUPS
                </h2>

                <div className="flex justify-center mb-6">
                  <svg
                    ref={svgRef}
                    width="300"
                    height="400"
                    viewBox="0 0 400 500"
                    className="cursor-pointer w-full max-w-[300px] lg:max-w-[350px]"
                  >
                    {/* Body outline */}
                    <path
                      d="M200,20 L190,30 L180,50 L170,70 L160,90 L150,110 L140,130 L130,150 L120,170 L110,190 L100,210 L90,230 L80,250 L70,270 L60,290 L50,310 L40,330 L30,350 L20,370 L10,390 L0,410 L10,430 L20,450 L30,470 L40,490 L60,500 L80,500 L100,490 L120,480 L140,470 L160,460 L180,450 L200,440 L220,450 L240,460 L260,470 L280,480 L300,490 L320,500 L340,500 L360,490 L370,470 L380,450 L390,430 L400,410 L390,390 L380,370 L370,350 L360,330 L350,310 L340,290 L330,270 L320,250 L310,230 L300,210 L290,190 L280,170 L270,150 L260,130 L250,110 L240,90 L230,70 L220,50 L210,30 Z"
                      fill="none"
                      stroke="#374151"
                      strokeWidth="2"
                    />

                    {/* Head */}
                    <circle cx="200" cy="40" r="20" fill="#374151" stroke="#6b7280" strokeWidth="2" />

                    {/* Muscle groups */}
                    {muscleGroups.map((muscle) => (
                      <motion.path
                        key={muscle.id}
                        d={muscle.svgPath}
                        fill={getMuscleFill(muscle.id)}
                        stroke={getMuscleStroke(muscle.id)}
                        strokeWidth="3"
                        className="cursor-pointer transition-all duration-300"
                        onMouseEnter={() => setHoveredMuscle(muscle.id)}
                        onMouseLeave={() => setHoveredMuscle('')}
                        onClick={() => {
                          setSelectedMuscle(muscle.id);
                          scrollToMuscle(muscle.id);
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      />
                    ))}
                  </svg>
                </div>

                {/* Current Selection Display */}
                <div className="text-center">
                  <div className="bg-gradient-to-br from-gray-900 to-gray-800  rounded-lg p-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {muscleGroups.find(m => m.id === selectedMuscle)?.name || 'Shoulders'}
                    </h3>
                    <p className="text-sm text-gray-300">
                      Scroll down to see detailed exercises ↓
                    </p>
                  </div>
                </div>

                {/* Navigation buttons */}
                {/* <div className="mt-6 grid grid-cols-2 gap-3">
                  {muscleGroups.map((muscle) => (
                    <motion.button
                      key={muscle.id}
                      onClick={() => {
                        setSelectedMuscle(muscle.id);
                        scrollToMuscle(muscle.id);
                      }}
                      onMouseEnter={() => setHoveredMuscle(muscle.id)}
                      onMouseLeave={() => setHoveredMuscle('')}
                      className={`p-2 lg:p-3 rounded-lg text-xs lg:text-sm font-semibold transition-all duration-300 ${
                        selectedMuscle === muscle.id
                          ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white scale-105'
                          : hoveredMuscle === muscle.id
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                          : 'bg-gray-800/50 text-gray-300 border border-gray-600/30 hover:bg-gray-700/50'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {muscle.name}
                    </motion.button>
                  ))}
                </div> */}
              </div>
            </motion.div>

            {/* Right: Scrollable Content */}
            <div className="space-y-12 pb-20">
              {muscleGroups.map((muscle, index) => (
                <ScrollTriggeredMuscleSection
                  key={muscle.id}
                  muscle={muscle}
                  index={index}
                  setSelectedMuscle={setSelectedMuscle}
                  sectionsRef={sectionsRef}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

interface ScrollTriggeredMuscleSectionProps {
  muscle: MuscleGroup;
  index: number;
  setSelectedMuscle: (id: string) => void;
  sectionsRef: React.MutableRefObject<{ [key: string]: HTMLDivElement | null }>;
}

function ScrollTriggeredMuscleSection({
  muscle,
  index,
  setSelectedMuscle,
  sectionsRef
}: ScrollTriggeredMuscleSectionProps) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false
  });

  // Update selected muscle when section comes into view
  useEffect(() => {
    if (inView) {
      setSelectedMuscle(muscle.id);
    }
  }, [inView, muscle.id, setSelectedMuscle]);

  return (
    <motion.div
      ref={(el) => {
        ref(el);
        sectionsRef.current[muscle.id] = el;
      }}
      initial={{ opacity: 0, y: 100 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="min-h-screen flex items-center"
      id={muscle.id}
    >
      <div className="w-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-red-500/20 p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center mb-8"
        >
          <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mr-6">
            <FontAwesomeIcon icon={faDumbbell} className="text-white text-2xl lg:text-3xl" />
          </div>
          <div>
            <h2 className="text-4xl lg:text-4xl font-black text-white mb-3">{muscle.name}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm lg:text-base">
              <span className="flex items-center text-gray-300">
                <FontAwesomeIcon icon={faClock} className="mr-2 text-red-500" />
                {muscle.duration}
              </span>
              <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                muscle.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                muscle.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {muscle.difficulty} Level
              </span>
            </div>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-lg lg:text-lg mb-10 leading-relaxed"
        >
          {muscle.description}
        </motion.p>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

          {/* Exercises */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-black/20 rounded-xl p-2 px-3 border border-red-500/10"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <FontAwesomeIcon icon={faPlay} className="mr-3 text-red-500" />
              Key Exercises
            </h3>
            <div className="space-y-4">
              {muscle.exercises.map((exercise, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                  className="flex items-center bg-gray-800/30 rounded-lg p-3 hover:bg-gray-700/30 transition-colors"
                >
                  <span className="w-3 h-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mr-4 flex-shrink-0"></span>
                  <span className="text-gray-300 font-small">{exercise}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-black/20 rounded-xl p-2 px-3 border border-orange-500/10"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
              <FontAwesomeIcon icon={faFire} className="mr-3 text-orange-500" />
              Benefits
            </h3>
            <div className="space-y-4">
              {muscle.benefits.map((benefit, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                  className="flex items-center bg-gray-800/30 rounded-lg p-3 hover:bg-gray-700/30 transition-colors"
                >
                  <span className="w-3 h-3 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full mr-4 flex-shrink-0"></span>
                  <span className="text-gray-300 font-small">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center"
        >
          <motion.button
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-12 py-4 rounded-full font-bold text-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-2xl"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(239, 68, 68, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Start {muscle.name} Workout
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}