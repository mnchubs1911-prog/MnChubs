import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Briefcase, Lightbulb, GraduationCap, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import api from '../lib/api.js';

const Home = () => {
  const [platformStats, setPlatformStats] = useState(null);
  const [notices, setNotices] = useState([]);
  const [noticesLoading, setNoticesLoading] = useState(true);
  const [noticesError, setNoticesError] = useState(false);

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

  useEffect(() => {
    let isMounted = true;

    const loadNotices = async () => {
      try {
        const response = await api.get('/events', { params: { type: 'notice' } });
        if (isMounted) {
          const latestNotices = response.data.data
            .slice()
            .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt));
          setNotices(latestNotices.slice(0, 3));
        }
      } catch (error) {
        console.error('Error loading college notices:', error);
        if (isMounted) {
          setNoticesError(true);
        }
      } finally {
        if (isMounted) {
          setNoticesLoading(false);
        }
      }
    };

    loadNotices();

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
      { label: 'Resources shared', value: formatStat(platformStats?.resourcesUploaded), color: 'text-violet-400' },
      { label: 'Active students', value: formatStat(platformStats?.activeStudents), color: 'text-purple-400' },
      { label: 'Senior mentors', value: formatStat(platformStats?.seniorMentors), color: 'text-cyan-400' },
      { label: 'Projects showcased', value: formatStat(platformStats?.projectsShowcased), color: 'text-rose-400' },
    ];
  }, [platformStats]);

  const features = [
    {
      title: 'Academic Repository',
      description: 'Find semester-wise notes, previous year papers, lab records, and trusted subject materials.',
      to: '/resources',
      icon: BookOpen,
      color: 'text-violet-400',
      surface: 'bg-violet-500/10',
    },
    {
      title: 'Ask Seniors',
      description: 'Get advice from students across branches, ask questions, and find a mentor.',
      to: '/community',
      icon: Users,
      color: 'text-purple-400',
      surface: 'bg-purple-500/10',
    },
    {
      title: 'Placement Preparation',
      description: 'Learn from interview experiences, topic-wise practice, and student roadmaps.',
      to: '/placements',
      icon: Briefcase,
      color: 'text-cyan-400',
      surface: 'bg-cyan-500/10',
    },
    {
      title: 'Projects Showcase',
      description: 'Share what you are building, find collaborators, and discover your next idea.',
      to: '/research',
      icon: Lightbulb,
      color: 'text-rose-400',
      surface: 'bg-rose-500/10',
    },
    {
      title: 'College Bulletins',
      description: 'Stay up to date with academic schedules, notices, events, and scholarships.',
      to: '/college',
      icon: GraduationCap,
      color: 'text-amber-400',
      surface: 'bg-amber-500/10',
    },
    {
      title: 'Contribution Badges',
      description: 'Earn recognition for sharing useful resources and helping your community.',
      to: '/dashboard',
      icon: ShieldCheck,
      color: 'text-emerald-400',
      surface: 'bg-emerald-500/10',
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-center"
            style={{
              backgroundImage: 'linear-gradient(90deg, rgba(248,250,252,.98) 0%, rgba(248,250,252,.92) 48%, rgba(248,250,252,.72) 100%), url("https://cygnusadvertising.in/wp-content/uploads/2025/04/1.jpg")',
              backgroundPosition: 'center 54%',
            }}
          />
          <div className="max-w-3xl px-6 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/85 px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
              <Zap className="h-4 w-4" /> Your campus, all in one place
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Make college life
              <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                work better.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              MncSphere brings your notes, mentors, campus updates, and career prep together—built by students, for students.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/resources"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:from-violet-500 hover:to-purple-500"
              >
                Explore resources <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/college"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/90 px-7 py-3.5 font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
              >
                Academic notices
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-4 md:gap-6 md:p-7">
          {stats.map((stat) => (
            <div key={stat.label} className="px-2 py-1 text-center md:text-left">
              <p className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">Campus updates</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Notices worth knowing</h2>
          </div>
          <Link to="/college" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900">
            All notices <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {noticesLoading ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading notices...</p>
        ) : noticesError ? (
          <p className="rounded-2xl border border-rose-200 bg-white p-6 text-sm text-rose-700">
            Notices could not be loaded. Please visit College Info to try again.
          </p>
        ) : notices.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {notices.map((notice) => (
              <article key={notice._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                  notice.isImportant ? 'bg-rose-50 text-rose-700' : 'bg-violet-50 text-violet-700'
                }`}>
                  {notice.isImportant ? 'Important notice' : 'Notice'}
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{notice.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{notice.description}</p>
                {notice.date && (
                  <p className="mt-3 text-xs text-slate-500">
                    Date: {new Date(notice.date).toLocaleDateString()}
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            No notices have been posted yet.
          </p>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">Made for student life</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Everything you need to move forward</h2>
          <p className="mt-3 leading-7 text-slate-600">
            From your next exam to your first internship, find the people and resources to help you get there.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.to}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
              >
                <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${feature.surface} ${feature.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-slate-900 transition-colors group-hover:text-violet-700">{feature.title}</h3>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-violet-700" />
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
