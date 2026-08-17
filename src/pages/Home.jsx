import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Briefcase, Lightbulb, GraduationCap, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import api from '../lib/api.js';

const Home = () => {
  const [platformStats, setPlatformStats] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadPlatformStats = async () => {
      try {
        const response = await api.get('/stats/platform');
        if (isMounted) {
          setPlatformStats(response.data.data);
        }
      } catch (error) {
        console.error('Error loading platform stats:', error);
      }
    };

    loadPlatformStats();

    return () => {
      isMounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const formatStat = (value) => {
      if (typeof value !== 'number') return '--';
      return new Intl.NumberFormat('en-IN').format(value);
    };

    return [
      {
        label: 'Resources Uploaded',
        value: formatStat(platformStats?.resourcesUploaded),
        color: 'text-violet-400',
      },
      {
        label: 'Active Students',
        value: formatStat(platformStats?.activeStudents),
        color: 'text-purple-400',
      },
      {
        label: 'Senior Mentors',
        value: formatStat(platformStats?.seniorMentors),
        color: 'text-cyan-400',
      },
      {
        label: 'Projects Showcased',
        value: formatStat(platformStats?.projectsShowcased),
        color: 'text-rose-400',
      },
    ];
  }, [platformStats]);

  return (
    <div className="relative overflow-hidden bg-[#0A0A1B] text-white">
      {/* Background Orbs */}
      <div className="absolute top-10 left-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 h-96 w-96 rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 self-center bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-violet-400">
            <Zap className="h-4 w-4" /> Sharing resources just got smarter
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Your College. Your Resources.{' '}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              One Platform.
            </span>
          </h1>
          <p className="text-lg text-gray-400 sm:text-xl">
            MncSphere is a comprehensive resource sharing platform designed for students. Explore notes, PYQs, placement roadmaps, mentorship networks, and showcase your projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
            <Link
              to="/resources"
              className="px-8 py-3.5 bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 rounded-full font-medium transition-all shadow-lg shadow-violet-500/20 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              Explore Resources <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/college"
              className="px-8 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full font-medium transition-colors"
            >
              Academic Notices
            </Link>
          </div>

          {/* Academic Notices Section Preview */}
          <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-4 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-violet-400 font-bold text-base">
                <GraduationCap className="h-5 w-5" /> Latest Academic Notices & Bulletins
              </div>
              <Link to="/college" className="text-xs font-semibold text-cyan-400 hover:underline">
                View All Notices &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl space-y-1">
                <span className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300 font-semibold text-[10px] uppercase">Exam Alert</span>
                <h4 className="font-semibold text-white text-sm line-clamp-1">Mid-Semester Exam Schedule Announced</h4>
                <p className="text-gray-400">Timetable and seating plan published for MnC & CSE departments.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl space-y-1">
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold text-[10px] uppercase">Notice</span>
                <h4 className="font-semibold text-white text-sm line-clamp-1">Course Registration Deadline Extended</h4>
                <p className="text-gray-400">Elective course registration window extended for 5th & 7th semesters.</p>
              </div>
              <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl space-y-1">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold text-[10px] uppercase">Event</span>
                <h4 className="font-semibold text-white text-sm line-clamp-1">Annual Hackathon & Project Expo</h4>
                <p className="text-gray-400">Register your team for the campus hackathon. Cash prizes up to ₹50,000.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Counter Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-16 border-t border-white/5 pt-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Features Built For Students
          </h2>
          <p className="text-gray-400 mt-2 text-sm">Everything you need to navigate through semester exams, internship preparation, and academic guides.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-violet-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">Academic Repository</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Browse semester-wise notes, previous year question papers (PYQs), end-semester guides, lab records, and subject reference materials.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-purple-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">Ask Seniors Forum</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Connect directly with seniors from different branches. Ask doubt questions, request study sessions, or get mentor recommendations.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-cyan-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">Placement & Internships</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Read interview and online assessment logs shared by students. Prepare using topic-wise sheets and verified DSA roadmaps.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-rose-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
              <Lightbulb className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">Projects Showcase</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Upload your projects, collaborate on open-source repositories, seek team members, or browse ideas for your next hackathon.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-amber-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">College Bulletins</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Keep track of official academic schedules, registrations, notices, exam dates, club recruitments, and scholarship updates.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:scale-[1.01] hover:border-emerald-500/30 transition-all flex flex-col gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold">Contribution Badges</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Earn reputation points by sharing helpful resources or answering forum questions. Climb the leaderboard and unlock cool badges!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
