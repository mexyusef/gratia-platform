
import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

export interface TeamMemberProps {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  linkedin?: string;
  email?: string;
}

const TeamMember = ({ name, role, bio, imageSrc, linkedin, email }: TeamMemberProps) => {
  return (
    <div className="bg-white rounded-lg shadow-subtle overflow-hidden">
      <div className="aspect-[4/3] bg-gratia-navy/10 relative">
        <img 
          src={imageSrc} 
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-heading font-semibold text-gratia-navy">{name}</h3>
        <p className="text-gratia-teal font-medium mb-3">{role}</p>
        <p className="text-gratia-navy/70 mb-4">{bio}</p>
        
        <div className="flex space-x-3">
          {linkedin && (
            <a 
              href={linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gratia-navy/70 hover:text-gratia-navy transition-colors"
              aria-label={`${name}'s LinkedIn profile`}
            >
              <Linkedin size={20} />
            </a>
          )}
          {email && (
            <a 
              href={`mailto:${email}`}
              className="text-gratia-navy/70 hover:text-gratia-navy transition-colors"
              aria-label={`Email ${name}`}
            >
              <Mail size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamMember;
