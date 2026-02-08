import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

// --- Types ---

export interface Template {
  id: string;
  title: string;
  industry: string;
  tags: string[];
  description: string;
  img: string;
  default_duration: string;
  default_platform: string;
  prompt_recipe: {
    visual_style: string;
    tone: string;
  };
  preset_inputs?: {
    offer?: string;
    audience?: string;
    desc?: string;
    location?: string;
    cta?: string;
    brand_colors?: { primary: string; accent: string };
  };
}

export interface AdCopy {
  hook: string;
  primary_text_variants: string[];
  headline_variants: string[];
  cta_variants: string[];
  captions_variants: string[];
  hashtags: string[];
}

export interface NanoPrompt {
  subject: string;
  action: string;
  environment: string;
  visual_style: string;
  lighting: string;
  color_palette: string;
  aspect_ratio: string;
  resolution: string;
  negative_prompt: string;
  metadata: string;
}

export interface Vo3Prompt {
  subject_character: string;
  action: string;
  environment: string;
  visual_style: string;
  camera_movement: string;
  lighting_atmosphere: string;
  sound_music: string;
  dialogue_voice: string;
}

export interface Project {
  id: string;
  name: string;
  templateId?: string;
  industry: string;
  platform: string;
  tone: string;
  duration: string;
  businessInfo: {
    name: string;
    location: string;
    website: string;
    offer: string;
    audience: string;
    desc: string;
  };
  generatedContent?: {
    adCopy?: AdCopy;
    nanoPrompt?: NanoPrompt;
    vo3Prompt?: Vo3Prompt;
  };
  updatedAt: string;
}

interface AppState {
  projects: Project[];
  templates: Template[];
  currentProject: Project | null;
  usage: {
    dailyGenerations: number;
    maxDaily: number;
    savedPacks: number;
    maxSaved: number;
  };

  // Actions
  createProject: (templateId?: string) => void;
  updateCurrentProject: (data: Partial<Project>) => void;
  saveCurrentProject: () => void;
  deleteProject: (id: string) => void;
  loadProject: (id: string) => void;
  incrementUsage: () => boolean;
  userProfile: {
    name: string;
    avatar: string;
  };
  updateUserProfile: (data: Partial<{ name: string; avatar: string }>) => void;
}

// --- Seed Data ---

const SEED_TEMPLATES: Template[] = [
  {
    id: 'restaurant-feature-menu',
    title: 'Restaurant — Feature Menu',
    industry: 'Restaurant',
    tags: ['Food', 'Promo', 'Menu'],
    description: 'High-converting food promo kit (photo + 30–45s reel) with strong CTA.',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80',
    default_duration: '30s',
    default_platform: 'Instagram Reels',
    prompt_recipe: { visual_style: 'Cinematic food closeups', tone: 'Clean' },
    preset_inputs: {
      offer: 'Chef’s Special Combo + Free Drink (Limited Time)',
      audience: 'Busy workers, families, food lovers within 10km',
      location: 'Your City',
      cta: 'Visit store',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'beauty-salon-glow-up',
    title: 'Beauty — Glow-Up Service',
    industry: 'Beauty',
    tags: ['Beauty', 'Spa', 'Luxury'],
    description: 'Salon / spa promo with premium visuals and DM booking flow.',
    img: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=500&q=80',
    default_duration: '30s',
    default_platform: 'TikTok',
    prompt_recipe: { visual_style: 'Bright, clean, soft lighting', tone: 'Luxury' },
    preset_inputs: {
      offer: 'Glow-Up Package: Facial + Brow + Mini Makeup (20% OFF)',
      audience: 'Women 18–40, professionals, bridal prep clients',
      location: 'Your City',
      cta: 'DM',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'real-estate-listing-spotlight',
    title: 'Real Estate — Listing',
    industry: 'Real Estate',
    tags: ['Property', 'Tour', 'Luxury'],
    description: 'Listing ad kit with a VO3 walkthrough storyboard and lead capture CTA.',
    img: 'https://images.unsplash.com/photo-1600596542815-e32c18e3cbfd?w=500&q=80',
    default_duration: '45s',
    default_platform: 'Instagram Reels',
    prompt_recipe: { visual_style: 'Wide angle, smooth glide', tone: 'Corporate' },
    preset_inputs: {
      offer: 'New Listing: Modern 3BR + 2BA + Parking (Book a Viewing)',
      audience: 'First-time buyers, diaspora buyers, families relocating',
      location: 'Your City',
      cta: 'WhatsApp',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'barbershop-fresh-cut-weekend',
    title: 'Barbershop — Fresh Cut',
    industry: 'Barbershop',
    tags: ['Men', 'Grooming', 'Style'],
    description: 'Fast-moving promo designed for shares + comment-to-DM conversions.',
    img: 'https://images.unsplash.com/photo-1585747685552-3a5a29710f2e?w=500&q=80',
    default_duration: '15s',
    default_platform: 'TikTok',
    prompt_recipe: { visual_style: 'High contrast, gritty, stylish', tone: 'Bold' },
    preset_inputs: {
      offer: 'Weekend Special: Haircut + Beard Line-Up (Save 15%)',
      audience: 'Men 16–45, students, working professionals',
      location: 'Your City',
      cta: 'Call',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'clinic-checkup-awareness',
    title: 'Clinic — Checkup Awareness',
    industry: 'Services',
    tags: ['Health', 'Trust', 'Wellness'],
    description: 'Trust-building medical promo (no risky claims) with appointment CTA.',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80',
    default_duration: '30s',
    default_platform: 'Facebook',
    prompt_recipe: { visual_style: 'Clean, professional, daylight', tone: 'Clean' },
    preset_inputs: {
      offer: 'General Wellness Checkup + Vital Signs Screening (Book Today)',
      audience: 'Adults 25–60, parents, health-conscious community',
      location: 'Your City',
      cta: 'Book now',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'fashion-new-drop',
    title: 'Fashion — New Drop',
    industry: 'E-commerce',
    tags: ['Streetwear', 'Hype', 'Fashion'],
    description: 'Streetwear/boutique launch kit with hype-style captions + reel storyboard.',
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    default_duration: '15s',
    default_platform: 'Instagram Reels',
    prompt_recipe: { visual_style: 'Flashy, dynamic, studio', tone: 'Funny' },
    preset_inputs: {
      offer: 'New Drop: Limited Edition Sets (While Stock Lasts)',
      audience: 'Trend lovers 16–34, Instagram shoppers, style enthusiasts',
      location: 'Your City',
      cta: 'DM',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'gym-30-day-challenge',
    title: 'Gym — 30-Day Challenge',
    industry: 'Fitness',
    tags: ['Fitness', 'Challenge', 'Motivation'],
    description: 'Fitness offer structured to drive comments + follow conversions.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80',
    default_duration: '30s',
    default_platform: 'TikTok',
    prompt_recipe: { visual_style: 'Fast paced, energetic', tone: 'Bold' },
    preset_inputs: {
      offer: '30-Day Challenge: Lose Fat + Build Shape (Join This Week)',
      audience: 'Men & women 18–45, beginners who need structure',
      location: 'Your City',
      cta: 'WhatsApp',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'cleaning-home-deep-clean',
    title: 'Cleaning — Deep Clean',
    industry: 'Services',
    tags: ['Home', 'Service', 'Clean'],
    description: 'Before/after style ad kit with booking CTA and trust-first language.',
    img: 'https://images.unsplash.com/photo-1581578731117-104f2a863ecc?w=500&q=80',
    default_duration: '30s',
    default_platform: 'Facebook',
    prompt_recipe: { visual_style: 'Bright, satisfying, timelapse', tone: 'Clean' },
    preset_inputs: {
      offer: 'Deep Clean Package: Kitchen + Bathroom + Floors (This Week Only)',
      audience: 'Busy families, Airbnb hosts, office managers',
      location: 'Your City',
      cta: 'Call',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'car-dealer-weekly-deal',
    title: 'Car Dealer — Weekly Deal',
    industry: 'Auto',
    tags: ['Auto', 'Deal', 'Trust'],
    description: 'Vehicle promo designed for leads: showcase, trust, and contact CTA.',
    img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80',
    default_duration: '30s',
    default_platform: 'Facebook',
    prompt_recipe: { visual_style: 'Sleek, metallic, showroom', tone: 'Corporate' },
    preset_inputs: {
      offer: 'Weekly Deal: Clean Used Cars + Flexible Payment Options (Inquire)',
      audience: 'Working professionals, rideshare drivers, families upgrading',
      location: 'Your City',
      cta: 'WhatsApp',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
  {
    id: 'event-planner-wedding-package',
    title: 'Events — Wedding Pkg',
    industry: 'Events',
    tags: ['Wedding', 'Events', 'Luxury'],
    description: 'Luxury event promo kit with strong social proof framing and booking CTA.',
    img: 'https://images.unsplash.com/photo-1510924199351-4e9d94df18a6?w=500&q=80',
    default_duration: '45s',
    default_platform: 'Instagram Reels',
    prompt_recipe: { visual_style: 'Romantic, soft focus, elegance', tone: 'Luxury' },
    preset_inputs: {
      offer: 'Wedding Package: Decor + Coordination + Vendors (Book Your Date)',
      audience: 'Engaged couples, families planning celebrations',
      location: 'Your City',
      cta: 'DM',
      brand_colors: { primary: '#0A2540', accent: '#00B140' }
    }
  },
];

// --- Store ---

export const useStore = create<AppState>((set, get) => ({
  projects: [],
  templates: SEED_TEMPLATES,
  currentProject: null,
  usage: {
    dailyGenerations: 0,
    maxDaily: 3, // Free tier limit
    savedPacks: 0,
    maxSaved: 5
  },

  createProject: (templateId) => {
    const template = get().templates.find(t => t.id === templateId);

    // Construct initial description from preset inputs if available
    const initialDesc = template?.preset_inputs ? [
      template.preset_inputs.desc,
      template.preset_inputs.cta ? `Call to Action: ${template.preset_inputs.cta}` : null,
      template.preset_inputs.brand_colors ? `Brand Colors: Primary ${template.preset_inputs.brand_colors.primary}, Accent ${template.preset_inputs.brand_colors.accent}` : null
    ].filter(Boolean).join('\n\n') : '';

    const newProject: Project = {
      id: uuidv4(),
      name: template ? template.title : 'New Project',
      templateId,
      industry: template?.industry || 'General',
      platform: template?.default_platform || 'TikTok',
      tone: template?.prompt_recipe.tone || 'Professional',
      duration: template?.default_duration || '30s',
      businessInfo: {
        name: '',
        location: template?.preset_inputs?.location || '',
        website: '',
        offer: template?.preset_inputs?.offer || '',
        audience: template?.preset_inputs?.audience || '',
        desc: initialDesc
      },
      updatedAt: new Date().toISOString()
    };
    set({ currentProject: newProject });
  },

  updateCurrentProject: (data) => {
    const current = get().currentProject;
    if (current) {
      set({ currentProject: { ...current, ...data, updatedAt: new Date().toISOString() } });
    }
  },

  saveCurrentProject: () => {
    const { currentProject, projects } = get();
    if (!currentProject) return;

    const exists = projects.find(p => p.id === currentProject.id);
    let newProjects;
    if (exists) {
      newProjects = projects.map(p => p.id === currentProject.id ? currentProject : p);
    } else {
      newProjects = [currentProject, ...projects];
    }

    set({ projects: newProjects, usage: { ...get().usage, savedPacks: newProjects.length } });
    // In a real app, save to Supabase here
    localStorage.setItem('projects', JSON.stringify(newProjects));
  },

  deleteProject: (id) => {
    const newProjects = get().projects.filter(p => p.id !== id);
    set({ projects: newProjects });
    localStorage.setItem('projects', JSON.stringify(newProjects));
  },

  loadProject: (id) => {
    const project = get().projects.find(p => p.id === id);
    if (project) set({ currentProject: project });
  },

  incrementUsage: () => {
    const { usage } = get();
    if (usage.dailyGenerations >= usage.maxDaily) return false;
    set({ usage: { ...usage, dailyGenerations: usage.dailyGenerations + 1 } });
    return true;
  },

  // User Profile
  userProfile: {
    name: 'Guest',
    avatar: ''
  },
  updateUserProfile: (data) => {
    const current = get().userProfile;
    const updated = { ...current, ...data };
    set({ userProfile: updated });
    localStorage.setItem('userProfile', JSON.stringify(updated));
  }
}));

// Initialize from local storage
try {
  const savedProjects = localStorage.getItem('projects');
  if (savedProjects) {
    useStore.setState({ projects: JSON.parse(savedProjects) });
  }

  const savedProfile = localStorage.getItem('userProfile');
  if (savedProfile) {
    useStore.setState({ userProfile: JSON.parse(savedProfile) });
  }
} catch (e) {
  console.error("Failed to load data", e);
}
