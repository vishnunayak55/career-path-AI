export interface Resource {
  name: string;
  url: string;
  type: 'Course' | 'Video' | 'Article' | 'Book' | 'Project';
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  resources: Resource[];
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export interface CareerRoadmap {
  careerName: string;
  description: string;
  phases: Phase[];
}

export interface CareerPreview {
  title: string;
  description: string;
  icon: string; // Lucide icon name or emoji
  popularity: string;
}
