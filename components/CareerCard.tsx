import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CareerPreview } from '../types';

interface CareerCardProps {
  career: CareerPreview;
  onClick: () => void;
  index: number;
}

const CareerCard: React.FC<CareerCardProps> = ({ career, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 cursor-pointer group hover:border-indigo-500/50 hover:bg-slate-800 transition-all shadow-lg hover:shadow-indigo-500/10"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-4xl">{career.icon}</span>
        <span className={`text-xs px-2 py-1 rounded-full border ${
          career.popularity.includes('High') || career.popularity.includes('Exploding') 
            ? 'bg-green-500/10 text-green-400 border-green-500/20' 
            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
        }`}>
          {career.popularity}
        </span>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
        {career.title}
      </h3>
      <p className="text-slate-400 text-sm mb-6 line-clamp-2">
        {career.description}
      </p>
      <div className="flex items-center text-indigo-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
        View Roadmap <ArrowRight className="w-4 h-4 ml-1" />
      </div>
    </motion.div>
  );
};

export default CareerCard;
