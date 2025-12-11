import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Download, Sparkles } from 'lucide-react';
import { CareerRoadmap, Skill } from '../types';
import RoadmapNode from './RoadmapNode';
import Button from './Button';

interface RoadmapViewProps {
  roadmap: CareerRoadmap;
  onBack: () => void;
}

const RoadmapView: React.FC<RoadmapViewProps> = ({ roadmap, onBack }) => {
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);

  const handleSkillClick = (skill: Skill) => {
    setActiveSkillId(activeSkillId === skill.id ? null : skill.id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 pt-8"
      >
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-6 pl-0 hover:bg-transparent hover:text-indigo-400">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Careers
        </Button>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> AI Generated Roadmap
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              {roadmap.careerName}
            </h1>
            <p className="text-slate-400 mt-4 text-lg max-w-2xl">
              {roadmap.description}
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">
              <Share2 className="w-4 h-4 mr-2" /> Share
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Phases and Skills */}
      <div className="space-y-16">
        {roadmap.phases.map((phase, phaseIndex) => (
          <motion.div 
            key={phase.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: phaseIndex * 0.2 }}
            className="relative"
          >
            {/* Phase Header */}
            <div className="flex items-center gap-4 mb-8 sticky top-4 z-20 bg-[#0f172a]/95 backdrop-blur py-4 border-b border-slate-800">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/20">
                {phaseIndex + 1}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-100">{phase.title}</h2>
                <p className="text-slate-400 text-sm">{phase.description}</p>
              </div>
            </div>

            {/* Skills List */}
            <div className="ml-5 border-l-2 border-slate-800 pl-8 relative">
              {phase.skills.map((skill, skillIndex) => (
                <RoadmapNode
                  key={skill.id}
                  skill={skill}
                  index={skillIndex}
                  isLast={skillIndex === phase.skills.length - 1}
                  onSelect={handleSkillClick}
                  isActive={activeSkillId === skill.id}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Footer CTA */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-indigo-900/50 to-purple-900/50 border border-indigo-500/20 text-center"
      >
        <h3 className="text-2xl font-bold text-white mb-2">Ready to start your journey?</h3>
        <p className="text-slate-300 mb-6">Bookmark this roadmap and start with the first resource today.</p>
        <Button variant="primary" size="lg">
          Start Learning Now
        </Button>
      </motion.div>
    </div>
  );
};

export default RoadmapView;
