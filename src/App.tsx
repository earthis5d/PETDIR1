import React, { useState, useEffect, useMemo } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate,
  useLocation
} from 'react-router-dom';
import { supabase } from './supabase';
import Auth from './pages/Auth';
import { 
  PawPrint, 
  Plus, 
  LogOut, 
  User as UserIcon, 
  Filter, 
  Search, 
  Sun, 
  Moon,
  Home,
  Heart,
  ChevronRight,
  X,
  Camera,
  Upload,
  Loader2,
  AlertCircle,
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Send,
  Check
} from 'lucide-react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Pet, Shelter } from './types';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = ({ user, onLogout, theme, toggleTheme }: { 
  user: any, 
  onLogout: () => void,
  theme: 'light' | 'dark',
  toggleTheme: () => void
}) => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
            <PawPrint className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">Paws & Home</span>
        </Link>

        <div className="flex items-center gap-4">
          <Link 
            to="/about" 
            className="hidden text-sm font-medium text-zinc-600 hover:text-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400 md:block"
          >
            About Us
          </Link>
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <Link 
                to="/dashboard" 
                className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 sm:flex"
              >
                <Home className="h-4 w-4" />
                Dashboard
              </Link>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <UserIcon className="h-4 w-4" />
              Shelter Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const PetCard = ({ pet }: { pet: Pet, key?: string }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={pet.photos && pet.photos.length > 0 ? pet.photos[0] : `https://picsum.photos/seed/${pet.id}/800/600`}
          alt={pet.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {pet.status === 'adopted' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
            <span className="rounded-full bg-white px-4 py-1 text-sm font-bold uppercase tracking-wider text-zinc-900 shadow-lg">
              Adopted
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{pet.name}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {pet.breed || 'Unknown Breed'} • {pet.age} {pet.age === 1 ? 'year' : 'years'} old
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              pet.species === 'dog' ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : 
              pet.species === 'cat' ? "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" :
              "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
            )}>
              {pet.species}
            </span>
            <span className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
              pet.status === 'available' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
            )}>
              {pet.status}
            </span>
          </div>
        </div>
        <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
          {pet.description || 'No description provided.'}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <Link 
            to={`/pet/${pet.id}`}
            className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
          >
            Learn More <ChevronRight className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2">
            <Link 
              to={`/pet/${pet.id}`}
              className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-600 transition-colors hover:bg-emerald-500 hover:text-white dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-emerald-500 dark:hover:text-white"
            >
              Contact Shelter
            </Link>
            <button className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-800">
              <Heart className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const PetDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pet, setPet] = useState<(Pet & { shelters: Shelter }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call to send email
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Sending message to shelter:', pet?.shelters.email, contactForm);
    
    setIsSubmitting(false);
    setSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
  };

  useEffect(() => {
    const fetchPetDetails = async () => {
      try {
        const { data, error } = await supabase
          .from('pets')
          .select('*, shelters(*)')
          .eq('id', id)
          .single();

        if (error) throw error;
        setPet(data);
      } catch (err: any) {
        console.error('Error fetching pet details:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchPetDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-emerald-500" />
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
        <h2 className="mt-4 text-2xl font-bold text-zinc-900 dark:text-white">Pet Not Found</h2>
        <p className="mt-2 text-zinc-500">The pet you are looking for might have been adopted or removed.</p>
        <button 
          onClick={() => navigate('/')}
          className="mt-8 rounded-xl bg-zinc-900 px-6 py-2 font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Photo Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[4/3] overflow-hidden rounded-3xl bg-zinc-100 dark:bg-zinc-800"
          >
            <img 
              src={pet.photos[activePhoto] || `https://picsum.photos/seed/${pet.id}/1200/900`}
              alt={pet.name}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          
          {pet.photos.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {pet.photos.map((photo, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActivePhoto(idx)}
                  className={cn(
                    "relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                    activePhoto === idx ? "border-emerald-500" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img src={photo} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">{pet.name}</h1>
              <span className={cn(
                "rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                pet.status === 'available' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              )}>
                {pet.status}
              </span>
            </div>
            <p className="mt-2 text-xl text-zinc-500 dark:text-zinc-400">
              {pet.breed || 'Unknown Breed'} • {pet.age} {pet.age === 1 ? 'year' : 'years'} old
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-900">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Species</p>
              <p className="mt-1 font-bold text-zinc-900 dark:text-white capitalize">{pet.species}</p>
            </div>
            <div className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-900">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Age</p>
              <p className="mt-1 font-bold text-zinc-900 dark:text-white">{pet.age} Years</p>
            </div>
            <div className="rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-900">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Status</p>
              <p className="mt-1 font-bold text-zinc-900 dark:text-white capitalize">{pet.status}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">About {pet.name}</h2>
            <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap">
              {pet.description || "No description available for this pet yet. Contact the shelter for more information."}
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Contact Shelter</h3>
              
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-emerald-50 p-8 text-center dark:bg-emerald-500/10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">Message Sent!</h4>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    The shelter has received your inquiry about {pet.name} and will get back to you soon.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Your Name</label>
                    <input
                      required
                      type="text"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Your Email</label>
                    <input
                      required
                      type="email"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder={`I'm interested in adopting ${pet.name}...`}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-4 font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-3xl border border-black/5 bg-zinc-50 p-6 dark:border-white/10 dark:bg-zinc-900/50">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Shelter Information</h3>
              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Home className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Shelter Name</p>
                    <p className="mt-0.5 font-bold text-zinc-900 dark:text-white">{pet.shelters.name}</p>
                  </div>
                </div>

                {pet.shelters.email && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Email Address</p>
                      <a href={`mailto:${pet.shelters.email}`} className="mt-0.5 font-medium text-zinc-900 hover:text-emerald-500 dark:text-white dark:hover:text-emerald-400 transition-colors">
                        {pet.shelters.email}
                      </a>
                    </div>
                  </div>
                )}

                {pet.shelters.phone && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Phone Number</p>
                      <a href={`tel:${pet.shelters.phone}`} className="mt-0.5 font-medium text-zinc-900 hover:text-emerald-500 dark:text-white dark:hover:text-emerald-400 transition-colors">
                        {pet.shelters.phone}
                      </a>
                    </div>
                  </div>
                )}

                {pet.shelters.address && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Location</p>
                      <p className="mt-0.5 font-medium text-zinc-900 dark:text-white leading-relaxed">
                        {pet.shelters.address}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState({ species: 'all', age: 'all', breed: 'all', status: 'available', search: '' });

  const uniqueBreeds = useMemo(() => {
    const breeds = new Set(
      pets
        .filter(p => filter.species === 'all' || p.species === filter.species)
        .map(p => p.breed)
        .filter(Boolean)
    );
    return ['all', ...Array.from(breeds)].sort();
  }, [pets, filter.species]);

  useEffect(() => {
    fetchPets();
    
    // Subscribe to changes
    const channel = supabase
      .channel('public:pets')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pets' }, () => {
        fetchPets();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchPets = async () => {
    try {
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .in('status', ['available', 'adopted'])
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPets(data || []);
    } catch (err: any) {
      console.error('Error fetching pets:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredPets = pets.filter(pet => {
    const nameMatch = pet.name.toLowerCase().includes(filter.search.toLowerCase());
    const speciesMatch = filter.species === 'all' || pet.species === filter.species;
    const breedMatch = filter.breed === 'all' || pet.breed === filter.breed;
    const statusMatch = filter.status === 'all' || pet.status === filter.status;
    let ageMatch = true;
    if (filter.age === 'baby') ageMatch = (pet.age || 0) < 1;
    if (filter.age === 'young') ageMatch = (pet.age || 0) >= 1 && (pet.age || 0) < 3;
    if (filter.age === 'adult') ageMatch = (pet.age || 0) >= 3 && (pet.age || 0) < 8;
    if (filter.age === 'senior') ageMatch = (pet.age || 0) >= 8;
    return nameMatch && speciesMatch && ageMatch && breedMatch && statusMatch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-6xl"
        >
          Find Your New <span className="text-emerald-500">Best Friend</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg text-zinc-600 dark:text-zinc-400"
        >
          Browse available pets from local shelters and give them a forever home.
        </motion.p>
      </header>

      {error && (
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-red-600 dark:bg-red-950/30 dark:text-red-400">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm font-medium">Error: {error}. Make sure your Supabase tables are set up.</p>
        </div>
      )}

      <div className="mb-8 flex flex-col gap-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Search pets by name..."
            value={filter.search}
            onChange={(e) => setFilter(f => ({ ...f, search: e.target.value }))}
            className="w-full rounded-2xl border border-black/5 bg-white py-4 pl-12 pr-4 text-lg shadow-sm outline-none transition-all focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/5 dark:border-white/10 dark:bg-zinc-900 dark:text-white"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {['all', 'dog', 'cat', 'rabbit'].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(f => ({ ...f, species: s, breed: 'all' }))}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  filter.species === s 
                    ? "bg-emerald-500 text-white" 
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                )}
              >
                {s === 'all' ? 'All Species' : s.charAt(0).toUpperCase() + s.slice(1) + 's'}
              </button>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-3">
            {(filter.species !== 'all' || filter.breed !== 'all' || filter.age !== 'all' || filter.status !== 'available' || filter.search !== '') && (
              <button
                onClick={() => setFilter({ species: 'all', age: 'all', breed: 'all', status: 'available', search: '' })}
                className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                Clear Filters
              </button>
            )}
            <select
            value={filter.status}
            onChange={(e) => setFilter(f => ({ ...f, status: e.target.value }))}
            className="rounded-xl border border-black/5 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="adopted">Adopted</option>
          </select>

          <select
            value={filter.breed}
            onChange={(e) => setFilter(f => ({ ...f, breed: e.target.value }))}
            className="rounded-xl border border-black/5 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <option value="all">All Breeds</option>
            {uniqueBreeds.filter(b => b !== 'all').map(breed => (
              <option key={breed} value={breed}>{breed}</option>
            ))}
          </select>

          <select
            value={filter.age}
            onChange={(e) => setFilter(f => ({ ...f, age: e.target.value }))}
            className="rounded-xl border border-black/5 bg-white px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm outline-none dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <option value="all">All Ages</option>
            <option value="baby">Baby (Under 1 year)</option>
            <option value="young">Young (1-3 years)</option>
            <option value="adult">Adult (3-8 years)</option>
            <option value="senior">Senior (8+ years)</option>
          </select>
        </div>
      </div>
    </div>

    {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      ) : filteredPets.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800">
          <PawPrint className="mb-4 h-12 w-12 text-zinc-300 dark:text-zinc-700" />
          <p className="text-zinc-500 dark:text-zinc-400">No pets found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

const ShelterDashboard = ({ user }: { user: any }) => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);

  useEffect(() => {
    fetchShelterPets();
    
    const channel = supabase
      .channel('shelter:pets')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'pets',
        filter: `shelter_id=eq.${user.id}`
      }, () => {
        fetchShelterPets();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);

  const fetchShelterPets = async () => {
    try {
      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('shelter_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPets(data || []);
    } catch (err) {
      console.error('Error fetching shelter pets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSavePet = async (petData: Partial<Pet>) => {
    try {
      if (editingPet) {
        const { error } = await supabase
          .from('pets')
          .update({
            name: petData.name,
            species: petData.species,
            breed: petData.breed,
            age: petData.age,
            description: petData.description,
            photos: petData.photos,
            status: petData.status
          })
          .eq('id', editingPet.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('pets')
          .insert([{
            name: petData.name,
            species: petData.species,
            breed: petData.breed,
            age: petData.age,
            description: petData.description,
            photos: petData.photos,
            shelter_id: user.id,
            status: 'available'
          }]);
        if (error) throw error;
      }
      setIsAdding(false);
      setEditingPet(null);
      fetchShelterPets();
    } catch (err) {
      console.error('Error saving pet:', err);
      alert('Error saving pet. Make sure RLS policies allow this.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Shelter Dashboard</h1>
          <p className="text-zinc-500 dark:text-zinc-400">Manage your pet listings</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 font-bold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600"
        >
          <Plus className="h-5 w-5" />
          Add Pet
        </button>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {pets.map((pet) => (
            <div key={pet.id} className="group relative">
              <PetCard pet={pet} />
              <div className="absolute right-2 top-2 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={() => setEditingPet(pet)}
                  className="rounded-lg bg-white/90 p-2 text-zinc-700 shadow-sm backdrop-blur-sm hover:bg-white dark:bg-zinc-800/90 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {(isAdding || editingPet) && (
          <PetFormModal 
            pet={editingPet} 
            onClose={() => { setIsAdding(false); setEditingPet(null); }} 
            onSave={handleSavePet}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const PetFormModal = ({ pet, onClose, onSave }: { 
  pet: Pet | null, 
  onClose: () => void, 
  onSave: (data: Partial<Pet>) => Promise<void> 
}) => {
  const [formData, setFormData] = useState<Partial<Pet>>(
    pet || { name: '', species: 'dog', breed: '', age: 0, description: '', photos: [] }
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const newPhotos = [...(formData.photos || [])];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('pets')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('pets')
          .getPublicUrl(filePath);

        newPhotos.push(publicUrl);
      }
      setFormData({ ...formData, photos: newPhotos });
    } catch (error: any) {
      console.error('Error uploading image:', error);
      alert(`Error uploading image: ${error.message || 'Unknown error'}. Make sure the "pets" bucket exists and is public.`);
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = [...(formData.photos || [])];
    newPhotos.splice(index, 1);
    setFormData({ ...formData, photos: newPhotos });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await onSave(formData);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900"
      >
        <div className="flex items-center justify-between border-b border-zinc-100 p-6 dark:border-zinc-800">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
            {pet ? 'Edit Pet Listing' : 'Add New Pet'}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X className="h-5 w-5 text-zinc-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-y-auto p-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Pet Name</label>
              <input
                required
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Species</label>
              <select
                value={formData.species}
                onChange={e => setFormData({ ...formData, species: e.target.value as 'dog' | 'cat' | 'rabbit' })}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="rabbit">Rabbit</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Breed</label>
              <input
                value={formData.breed}
                onChange={e => setFormData({ ...formData, breed: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Age (Years)</label>
              <input
                type="number"
                value={formData.age}
                onChange={e => setFormData({ ...formData, age: Number(e.target.value) })}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Pet Photos</label>
              
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {formData.photos?.map((photo, index) => (
                  <div key={index} className="group relative aspect-square overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                    <img 
                      src={photo} 
                      alt={`Pet ${index + 1}`} 
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
                
                <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50 transition-colors hover:border-emerald-500 hover:bg-emerald-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/5">
                  {uploading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-emerald-500" />
                  ) : (
                    <>
                      <Upload className="h-6 w-6 text-zinc-400" />
                      <span className="mt-2 text-xs font-medium text-zinc-500">Upload</span>
                    </>
                  )}
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />
                </label>
              </div>
            </div>
            {pet && (
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Status</label>
                <select
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value as 'available' | 'adopted' })}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <option value="available">Available</option>
                  <option value="adopted">Adopted</option>
                </select>
              </div>
            )}
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-6 py-2 font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              disabled={isSubmitting}
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-8 py-2 font-bold text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {pet ? 'Update Listing' : 'Create Listing'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// --- About Page ---

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-xl shadow-emerald-500/20">
          <PawPrint className="h-10 w-10" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Our Mission: <span className="text-emerald-500">Every Pet Home</span>
        </h1>
        <p className="mt-6 text-xl text-zinc-600 dark:text-zinc-400">
          Paws & Home is dedicated to bridging the gap between shelters and loving families.
        </p>
      </motion.div>

      <div className="mt-20 grid gap-12 sm:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Our Vision</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            We envision a world where no pet is left behind. By leveraging technology, we make the adoption process transparent, accessible, and joyful for everyone involved.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">How It Works</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            Shelters can easily list pets, manage profiles, and connect with potential adopters. Adopters can browse, filter, and inquire about their future best friends with ease.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-20 rounded-3xl bg-zinc-900 p-8 text-center text-white dark:bg-emerald-500/10 sm:p-12"
      >
        <h2 className="text-3xl font-bold">Get Involved</h2>
        <p className="mt-4 text-lg text-zinc-400 dark:text-emerald-100/70">
          Whether you're a shelter looking to reach more people or an individual ready to adopt, your journey starts here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/auth"
            className="rounded-xl bg-emerald-500 px-8 py-3 font-bold text-white transition-transform hover:scale-105"
          >
            Join as a Shelter
          </Link>
          <Link
            to="/"
            className="rounded-xl bg-white px-8 py-3 font-bold text-zinc-900 transition-transform hover:scale-105"
          >
            Browse Pets
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsAuthReady(true);
      if (session?.user) {
        checkShelterProfile(session.user);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkShelterProfile(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkShelterProfile = async (u: any) => {
    try {
      const { data, error } = await supabase
        .from('shelters')
        .select('*')
        .eq('id', u.id)
        .single();

      if (error && error.code === 'PGRST116') { // Not found
        await supabase.from('shelters').insert([{
          id: u.id,
          name: u.user_metadata.full_name || 'Unnamed Shelter',
          email: u.email || ''
        }]);
      }
    } catch (err) {
      console.error('Error checking shelter profile:', err);
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!isAuthReady) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <Loader2 className="h-10 w-10 animate-spin text-emerald-500" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-zinc-50 transition-colors dark:bg-zinc-950">
        <Navbar 
          user={user} 
          onLogout={handleLogout} 
          theme={theme} 
          toggleTheme={toggleTheme} 
        />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/pet/:id" element={<PetDetailsPage />} />
            <Route path="/auth" element={<Auth />} />
            <Route 
              path="/dashboard" 
              element={user ? <ShelterDashboard user={user} /> : <Auth />} 
            />
          </Routes>
        </main>

        <footer className="mt-20 border-t border-black/5 py-12 dark:border-white/10">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2 text-zinc-400">
              <PawPrint className="h-5 w-5" />
              <span className="font-medium">Paws & Home © 2026</span>
            </div>
            <p className="mt-2 text-sm text-zinc-500">Connecting pets with loving families.</p>
            <div className="mt-6 flex justify-center gap-6">
              <Link to="/about" className="text-sm font-medium text-zinc-500 hover:text-emerald-500 dark:text-zinc-400">About Us</Link>
              <Link to="/" className="text-sm font-medium text-zinc-500 hover:text-emerald-500 dark:text-zinc-400">Browse Pets</Link>
              <Link to="/auth" className="text-sm font-medium text-zinc-500 hover:text-emerald-500 dark:text-zinc-400">Shelter Portal</Link>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
