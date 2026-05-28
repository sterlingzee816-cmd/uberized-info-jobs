import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Globe, Briefcase, User, MapPin, Search, Star, Clock, CheckCircle2, DollarSign, PlusCircle, Trash2 } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// --- Types & Storage ---

interface ServiceRequest {
  id: string;
  type: string;
  status: 'pending' | 'active' | 'completed';
  date: string;
  provider: string;
  price: number;
}

interface JobOffer {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  postedAt: string;
}

const STORAGE_KEYS = {
  BOOKINGS: 'uber_wash_bookings',
  JOBS: 'uber_wash_jobs',
  PREMIUM_ACCESS: 'uber_wash_premium',
};

// --- Components ---

const Navigation = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', label: 'Services', icon: Home },
    { path: '/info', label: 'Premium Info', icon: Globe },
    { path: '/jobs', label: 'Jobs', icon: Briefcase },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border px-4 py-2 md:top-0 md:bottom-auto md:border-b md:border-t-0">
      <div className="max-w-screen-xl mx-auto flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col md:flex-row items-center gap-1 md:gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs md:text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

const ServicesPage = () => {
  const [bookings, setBookings] = useState<ServiceRequest[]>([]);
  
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  const providers = [
    { name: 'Eco Shine Car Wash', rating: 4.8, time: '15 min', price: 25, image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=200&auto=format&fit=crop' },
    { name: 'Pro Polish Mobile', rating: 4.9, time: '22 min', price: 35, image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d59085?q=80&w=200&auto=format&fit=crop' },
    { name: 'Quick Wash Express', rating: 4.5, time: '10 min', price: 15, image: 'https://images.unsplash.com/photo-1552933529-e359b2477262?q=80&w=200&auto=format&fit=crop' },
  ];

  const handleBook = (provider: typeof providers[0]) => {
    const newBooking: ServiceRequest = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'Car Wash',
      status: 'pending',
      date: new Date().toLocaleString(),
      provider: provider.name,
      price: provider.price,
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
    toast.success(`Booking request sent to ${provider.name}!`);
  };

  return (
    <div className="space-y-6">
      <section className="relative h-48 rounded-2xl overflow-hidden mb-8">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/81e857a2-03bb-45f4-8246-0a1ffd1ef927/car-wash-service-hero-bc361366-1779929796179.webp" 
          alt="Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center p-6">
          <div className="text-white">
            <h1 className="text-3xl font-bold mb-2">Wash Anywhere</h1>
            <p className="opacity-90">Premium car washing services at your doorstep.</p>
          </div>
        </div>
      </section>

      <Tabs defaultValue="available" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="available">Available Services</TabsTrigger>
          <TabsTrigger value="active">Active Bookings ({bookings.filter(b => b.status !== 'completed').length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="available" className="mt-4 space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {providers.map((provider, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={provider.name}
              >
                <Card className="overflow-hidden">
                  <img src={provider.image} alt={provider.name} className="h-40 w-full object-cover" />
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{provider.name}</CardTitle>
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Star className="fill-yellow-400 text-yellow-400" size={12} />
                        {provider.rating}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <Clock size={14} /> Arrives in {provider.time}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="flex justify-between items-center bg-muted/30 pt-4">
                    <span className="text-xl font-bold">${provider.price}</span>
                    <Button onClick={() => handleBook(provider)}>Request Now</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="active" className="mt-4">
          {bookings.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="mx-auto mb-4 opacity-20" size={48} />
              <p>No active wash requests. Ready for a shine?</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((booking) => (
                <Card key={booking.id} className="border-l-4 border-l-primary">
                  <CardContent className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">{booking.provider}</h4>
                      <p className="text-sm text-muted-foreground">{booking.date}</p>
                      <Badge variant={booking.status === 'pending' ? 'outline' : 'default'} className="mt-1">
                        {booking.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">${booking.price}</p>
                      <Button variant="ghost" size="sm" className="text-destructive h-8 px-2" onClick={() => {
                        const updated = bookings.filter(b => b.id !== booking.id);
                        setBookings(updated);
                        localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
                        toast.info("Booking cancelled");
                      }}>
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

const PremiumInfoPage = () => {
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const access = localStorage.getItem(STORAGE_KEYS.PREMIUM_ACCESS);
    if (access === 'true') setHasAccess(true);
  }, []);

  const handlePay = () => {
    localStorage.setItem(STORAGE_KEYS.PREMIUM_ACCESS, 'true');
    setHasAccess(true);
    toast.success("Payment successful! Welcome to Premium Info.");
  };

  const newsItems = [
    { title: "The Future of AI in Daily Life", category: "Technology", content: "Artificial Intelligence is rapidly evolving from a niche tool to an essential part of our daily routines. From personalized health advice to smart home management, the next decade will see AI becoming virtually invisible but omnipresent." },
    { title: "Global Economic Shifts 2025", category: "Finance", content: "New emerging markets are challenging established financial hubs. Sustainability is becoming the primary driver of investment decisions worldwide." },
    { title: "Sustainable Energy Breakthroughs", category: "Environment", content: "Recent advancements in solid-state batteries are promising to double the range of electric vehicles while drastically reducing charging times." },
  ];

  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md"
        >
          <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Globe size={40} />
          </div>
          <h1 className="text-3xl font-bold mb-4">World Wide Information Hub</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            Unlock exclusive insights, global news trends, and deep-dive reports. 
            Join thousands of informed readers today.
          </p>
          <Card className="bg-primary text-primary-foreground border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-4xl">$1</CardTitle>
              <CardDescription className="text-primary-foreground/80">Lifetime Access</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button onClick={handlePay} size="lg" className="w-full bg-white text-primary hover:bg-white/90 font-bold">
                Unlock Premium Access
              </Button>
            </CardFooter>
          </Card>
          <p className="mt-4 text-xs text-muted-foreground">Secure simulated payment</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Premium Insights</h1>
          <p className="text-muted-foreground">Curated world wide intelligence</p>
        </div>
        <Badge className="bg-primary text-primary-foreground">PREMIUM ACCESS</Badge>
      </header>

      <section className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/81e857a2-03bb-45f4-8246-0a1ffd1ef927/world-info-hero-ae822612-1779929796318.webp" 
          alt="Premium" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-end p-8">
          <div className="mt-auto text-white">
            <Badge className="mb-2">FEATURED REPORT</Badge>
            <h2 className="text-2xl font-bold">The Great Decoupling: Global Supply Chain Evolution</h2>
          </div>
        </div>
      </section>

      <div className="grid gap-6">
        {newsItems.map((news, i) => (
          <Card key={i} className="group hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">{news.category}</Badge>
                <span className="text-xs text-muted-foreground">Updated 2h ago</span>
              </div>
              <CardTitle className="text-xl leading-tight">{news.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{news.content}</p>
            </CardContent>
            <CardFooter>
              <Button variant="ghost" className="text-primary p-0 h-auto font-semibold hover:bg-transparent">Read Full Report →</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

const JobsPage = () => {
  const [jobs, setJobs] = useState<JobOffer[]>([]);
  const [isPosting, setIsPosting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.JOBS);
    if (saved) {
      setJobs(JSON.parse(saved));
    } else {
      const initialJobs = [
        { id: '1', title: 'Senior React Developer', company: 'TechFlow', location: 'Remote', salary: '$120k - $160k', description: 'Looking for a React expert to lead our frontend team.', postedAt: '2 days ago' },
        { id: '2', title: 'Project Manager', company: 'Urban Services', location: 'London, UK', salary: '£55k - £70k', description: 'Coordinate mobile service providers and optimize logistics.', postedAt: '1 day ago' },
      ];
      setJobs(initialJobs);
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(initialJobs));
    }
  }, []);

  const handlePostJob = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newJob: JobOffer = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.get('title') as string,
      company: formData.get('company') as string,
      location: formData.get('location') as string,
      salary: formData.get('salary') as string,
      description: formData.get('description') as string,
      postedAt: 'Just now',
    };
    const updated = [newJob, ...jobs];
    setJobs(updated);
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(updated));
    setIsPosting(false);
    toast.success("Job offer posted successfully!");
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Opportunity Hub</h1>
          <p className="text-muted-foreground">Find or post your next big break</p>
        </div>
        <Dialog open={isPosting} onOpenChange={setIsPosting}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2 shadow-lg">
              <PlusCircle size={18} /> Post a Job
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={handlePostJob}>
              <DialogHeader>
                <DialogTitle>Post Job Offer</DialogTitle>
                <DialogDescription>Share an opportunity with our global community.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Job Title</Label>
                  <Input id="title" name="title" placeholder="e.g. Senior Frontend Engineer" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" placeholder="Company name" required />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" placeholder="Remote or City" required />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="salary">Salary Range</Label>
                  <Input id="salary" name="salary" placeholder="e.g. $80k - $100k" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" placeholder="Brief job description..." required />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full">Publish Offer</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative rounded-3xl overflow-hidden h-40 mb-8 shadow-md">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/81e857a2-03bb-45f4-8246-0a1ffd1ef927/job-board-hero-73c55fd6-1779929795935.webp" 
          alt="Jobs" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center px-8">
          <div className="bg-white/90 p-4 rounded-xl shadow-lg border border-white max-w-sm">
            <p className="text-sm font-bold text-primary mb-1">PRO TIP</p>
            <p className="text-sm text-foreground">Verified employers get 3x more applications. Complete your profile today.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {jobs.map((job) => (
          <motion.div
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={job.id}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center text-primary font-bold shrink-0">
                      {job.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg leading-tight mb-1">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.company}</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><DollarSign size={14} /> {job.salary}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2">
                    <span className="text-xs text-muted-foreground">{job.postedAt}</span>
                    <Button variant="secondary" size="sm">Apply Now</Button>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground line-clamp-2">{job.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ProfilePage = () => {
  const [stats, setStats] = useState({ bookings: 0, jobs: 0, premium: false });

  useEffect(() => {
    const bookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || '[]');
    const jobs = JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS) || '[]');
    const premium = localStorage.getItem(STORAGE_KEYS.PREMIUM_ACCESS) === 'true';
    setStats({ bookings: bookings.length, jobs: jobs.length, premium });
  }, []);

  const clearData = () => {
    localStorage.clear();
    setStats({ bookings: 0, jobs: 0, premium: false });
    toast.success("All local data has been reset.");
    window.location.reload();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-block relative">
          <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-3xl font-bold mb-4">
            JD
          </div>
          <div className="absolute bottom-4 right-0 h-6 w-6 rounded-full bg-green-500 border-2 border-white"></div>
        </div>
        <h1 className="text-2xl font-bold">John Doe</h1>
        <p className="text-muted-foreground">Verified User • Premium Member</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Wash Bookings', value: stats.bookings },
          { label: 'Job Posts', value: stats.jobs },
          { label: 'Premium', value: stats.premium ? 'YES' : 'NO' },
        ].map((stat) => (
          <Card key={stat.label} className="text-center p-4">
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Settings & Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Star size={18} />
                </div>
                <span>Membership Details</span>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                  <DollarSign size={18} />
                </div>
                <span>Payment Methods</span>
              </div>
              <ChevronRight size={18} className="text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
            <CardDescription>Reset all local storage and start fresh</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="destructive" className="w-full gap-2" onClick={clearData}>
              <Trash2 size={18} /> Reset All App Data
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

const ChevronRight = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

// --- App Shell ---

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50/50 pb-20 md:pb-0 md:pt-16">
        <Navigation />
        <main className="max-w-screen-xl mx-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<ServicesPage />} />
              <Route path="/info" element={<PremiumInfoPage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Toaster position="top-center" richColors />
      </div>
    </Router>
  );
}

export default App;