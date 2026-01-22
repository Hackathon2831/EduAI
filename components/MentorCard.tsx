
import React from 'react';
import { Mentor } from '../types';

interface MentorCardProps {
  mentor: Mentor;
  onSelect: (mentor: Mentor) => void;
}

const MentorCard: React.FC<MentorCardProps> = ({ mentor, onSelect }) => {
  return (
    <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-slate-100 card-hover group cursor-pointer" onClick={() => onSelect(mentor)}>
      <div className="relative h-56 w-full overflow-hidden rounded-[1.5rem] mb-4">
        <img 
          src={mentor.imageUrl} 
          alt={mentor.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
          {mentor.company}
        </div>
        <div className="absolute top-3 right-3 bg-yellow-400 text-slate-900 px-2.5 py-1 rounded-full text-[10px] font-black shadow-lg">
          ★ {mentor.rating}
        </div>
      </div>
      <div className="px-2">
        <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">{mentor.name}</h3>
        <p className="text-sm font-medium text-blue-500 mb-3">{mentor.role}</p>
        
        <div className="flex flex-wrap gap-1.5 mb-4">
          {mentor.expertise.slice(0, 2).map((skill) => (
            <span key={skill} className="bg-slate-50 text-slate-600 text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-tighter">
              {skill}
            </span>
          ))}
        </div>
        
        <button 
          className="w-full bg-slate-900 group-hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-slate-200 group-hover:shadow-blue-200"
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default MentorCard;
