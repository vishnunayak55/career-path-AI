import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, BookOpen, ExternalLink, PlayCircle, FileText } from 'lucide-react';
import { Skill, Resource } from '../types';

interface RoadmapNodeProps {
  skill: Skill;
  index: number;
  isLast: boolean;
  onSelect: (skill: Skill) => void;
  isActive: boolean;
}

const ResourceIcon: React.FC<{ type: Resource['type'] }> = ({ type }) => {
  switch (type) {
    case 'Video': return <PlayCircle className="w-4 h-4" />;
    case 'Book': return <BookOpen className="w-4 h-4" />;
    case 'Article': return <FileText className="w-4 h-4" />;
    default: return <ExternalLink className="w-4 h-4" />;
  }
};

const RoadmapNode: React.FC<RoadmapNodeProps> = ({ skill, index, isLast, onSelect, isActive }) => {
  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      {/* Connector Line */}
      {!isLast && (
        <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-slate-700" />
      )}
      
      {/* Node Dot */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: index * 0.1 }}
        className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 ${
          isActive ? 'border-indigo-500 bg-white' : 'border-slate-600 bg-slate-900'
        } z-10 transition-colors duration-300`}
      />

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.1 + 0.2 }}
        className={`p-5 rounded-lg border transition-all cursor-pointer ${
          isActive 
            ? 'bg-indigo-900/20 border-indigo-500/50 shadow-lg shadow-indigo-500/10' 
            : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
        }`}
        onClick={() => onSelect(skill)}
      >
        <div className="flex justify-between items-start">
          <h4 className={`text-lg font-semibold ${isActive ? 'text-indigo-300' : 'text-slate-200'}`}>
            {skill.name}
          </h4>
          {isActive && <CheckCircle2 className="w-5 h-5 text-indigo-400" />}
        </div>
        
        <p className="text-slate-400 text-sm mt-2 mb-4 leading-relaxed">
          {skill.description}
        </p>

        {isActive && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 pt-4 border-t border-slate-700/50"
          >
            <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
              Recommended Resources
            </h5>
            <div className="space-y-2">
              {skill.resources.map((resource, i) => (
                <a
                  key={i}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-700/50 text-slate-300 hover:text-white transition-colors group"
                >
                  <span className="text-indigo-400 group-hover:text-indigo-300">
                    <ResourceIcon type={resource.type} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{resource.name}</p>
                    <p className="text-xs text-slate-500">{resource.type}</p>
                  </div>
                  <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default RoadmapNode;
