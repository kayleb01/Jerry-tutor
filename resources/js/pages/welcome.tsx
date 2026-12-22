import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import AppLogoImage from '@/components/app-logo-image';
import Icon from '@/components/icon';
import type { IconName } from '@/components/icon';
import { useReveal } from '@/lib/use-reveal';
import { cn } from '@/lib/utils';
import { dashboard, login, register } from '@/routes';
import { join as tutorsJoin } from '@/routes/tutors';

const CONTACT_EMAIL = 'info@jerrygreatacademy.com';
const CONTACT_PHONE = '+234 903 437 4981';
const CONTACT_PHONE_HREF = 'tel:+2349034374981';

const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#programmes', label: 'Programmes' },
    { href: '#skills', label: 'Skills Beyond Classroom' },
    { href: '#online-classroom', label: 'Online Classroom' },
    { href: '#blog', label: 'Blog' },
    { href: '#tutors', label: 'For Tutors' },
    { href: '#events', label: 'Events' },
    { href: '#contact', label: 'Contact' },
];

const portals = [
    'Student Portal',
    'Parent Portal',
    'Tutor Portal',
    'Admin Login',
];

const heroPoints = [
    'Personalised 1-to-1 support from expert tutors',
    'Better grades, stronger confidence',
    'Flexible lessons: learn from anywhere',
];

const heroFacts = [
    { value: '1-to-1', label: 'Personalised tutoring' },
    { value: 'KS1 – A Level', label: 'UK curriculum and exam prep' },
    { value: 'Global learners', label: 'UK · Canada · Nigeria' },
];

const pillars: { icon: IconName; title: string; body: string }[] = [
    {
        icon: 'graduation',
        title: 'Personalised Learning',
        body: 'Tailored support to meet every learner’s needs.',
    },
    {
        icon: 'users',
        title: 'Expert Tutors',
        body: 'Qualified, experienced and passionate educators.',
    },
    {
        icon: 'chart',
        title: 'Academic Progress',
        body: 'Continuous assessment and meaningful feedback.',
    },
    {
        icon: 'bulb',
        title: 'Skills for Life',
        body: 'Leadership, creativity, critical thinking and digital skills.',
    },
];

const aboutPoints = [
    'High-quality, learner-centred tutoring',
    'UK curriculum and examination preparation',
    'A blend of academic, skills and character development',
];

const programmes = [
    {
        badge: 'KS1',
        range: 'Year 1 – Year 2',
        title: 'KS1 Programme',
        body: 'Early reading, writing and number foundations in a warm, supportive setting.',
    },
    {
        badge: 'KS2',
        range: 'Year 3 – Year 6',
        title: 'KS2 Programme',
        body: 'Confident reading, writing and maths, with SATs preparation.',
    },
    {
        badge: 'KS3',
        range: 'Year 7 – Year 9',
        title: 'KS3 Programme',
        body: 'Deeper subject knowledge and strong study habits across Years 7 to 9.',
    },
    {
        badge: 'GCSE',
        range: 'Year 10 – Year 11',
        title: 'GCSE Programme',
        body: 'Exam technique, revision and one-to-one support across core subjects.',
    },
    {
        badge: 'A Level',
        range: 'Year 12 – Year 13',
        title: 'A Level Programme',
        body: 'Subject depth and independent study for university-ready learners.',
    },
    {
        badge: '11+',
        range: 'Entrance exams',
        title: '11+ Exam Preparation',
        body: 'Focused entrance exam readiness, with practice and clear feedback.',
    },
];

const subjects: { icon: IconName; title: string; body: string }[] = [
    {
        icon: 'calculator',
        title: 'Mathematics',
        body: 'Number, algebra, statistics, geometry',
    },
    {
        icon: 'book',
        title: 'English',
        body: 'Reading, writing and comprehension',
    },
    {
        icon: 'flask',
        title: 'Sciences',
        body: 'Physics, Chemistry, Biology',
    },
    { icon: 'globe', title: 'Languages', body: 'e.g. French, Spanish' },
    { icon: 'music', title: 'Music', body: 'Piano, Guitar & Theory' },
];

const skills: { icon: IconName; title: string }[] = [
    { icon: 'chess', title: 'Chess' },
    { icon: 'piano', title: 'Piano & Music' },
    { icon: 'pen', title: 'Graphic Design' },
    { icon: 'code', title: 'Web Development' },
    { icon: 'mic', title: 'Public Speaking' },
    { icon: 'flag', title: 'Leadership' },
    { icon: 'bulb', title: 'Critical Thinking' },
    { icon: 'chip', title: 'AI & Digital Skills' },
];

const onlineFeatures: { icon: IconName; title: string; body: string }[] = [
    {
        icon: 'video',
        title: 'Live online classes',
        body: 'Learn with a dedicated tutor from home, at a time that suits your family.',
    },
    {
        icon: 'file',
        title: 'Resources, quizzes and assignments',
        body: 'Practice materials and year-group quizzes that reinforce every lesson.',
    },
    {
        icon: 'chart',
        title: 'Progress parents can see',
        body: 'Attendance, class reports and regular feedback, so you always know how your child is doing.',
    },
];

const quizTopics = ['Number', 'Algebra', 'Statistics', 'Geometry'];
const quizLevels = ['Easy', 'Intermediate', 'Hard', 'Challenging'];

const steps = [
    {
        title: 'Enquire',
        body: 'Tell us about your child’s learning needs and goals.',
    },
    {
        title: 'Get Matched',
        body: 'We assign the right tutor and create a learning plan.',
    },
    {
        title: 'Learn & Practise',
        body: 'Attend live online classes, access resources and complete assignments.',
    },
    {
        title: 'Track Progress',
        body: 'Receive regular feedback and monitor your child’s growth.',
    },
];

const reasons: { icon: IconName; title: string; body: string }[] = [
    {
        icon: 'star',
        title: 'Academic Excellence',
        body: 'Strong subject support and exam preparation.',
    },
    {
        icon: 'users',
        title: 'Trusted Tutors',
        body: 'Experienced, innovative and student-focused.',
    },
    {
        icon: 'heart',
        title: 'Well-Rounded Learning',
        body: 'Academics, skills and character in one place.',
    },
    {
        icon: 'calendar',
        title: 'Flexible & Online',
        body: 'Learn from anywhere on a flexible schedule.',
    },
    {
        icon: 'shield',
        title: 'Supportive Community',
        body: 'A safe, encouraging and purpose-driven space.',
    },
];

const stats = [
    { value: '6', label: 'Programmes' },
    { value: '1-to-1', label: 'Personalised tutoring' },
    { value: 'KS1–A Level', label: 'Full UK curriculum range' },
    { value: '100%', label: 'Online, anywhere' },
];

const gallery = [
    {
        src: '/images/home/work-online-tutoring.jpg',
        title: 'Online Tutoring Sessions',
    },
    { src: '/images/home/work-school-outreach.jpg', title: 'School Outreach' },
    { src: '/images/home/work-seminars.jpg', title: 'Seminars & Bootcamps' },
    {
        src: '/images/home/work-enrichment-clubs.jpg',
        title: 'Enrichment Clubs',
    },
];

const videoStories = [
    {
        kind: 'Parent story',
        title: '“My child enjoys learning again”',
        by: 'Parent, KS2 programme',
        panel: 'bg-tertiary-key',
        circle: '-top-10 -right-6 size-36 bg-tertiary-30/70',
    },
    {
        kind: 'Student story',
        title: '“Maths finally makes sense”',
        by: 'Student, GCSE programme',
        panel: 'bg-primary-10',
        circle: '-bottom-16 -left-10 size-44 bg-tertiary-30/70',
    },
    {
        kind: 'Parent story',
        title: '“Confidence and real life skills”',
        by: 'Parent, KS3 programme',
        panel: 'bg-tertiary-40',
        circle: '-right-8 -bottom-14 size-44 bg-tertiary-30/70',
    },
];

const testimonials = [
    {
        quote: 'The classes are engaging and well-structured. My child is more confident and enjoys learning again.',
        by: 'Parent',
    },
    {
        quote: 'The tutors explain concepts clearly and always give helpful feedback. It has really improved my understanding.',
        by: 'Student',
    },
    {
        quote: 'Jerrygreat Academy combines academic support with valuable life skills. It’s been a great experience for our family.',
        by: 'Parent',
    },
];

const countries = [
    { code: 'UK', name: 'United Kingdom', range: 'KS2 – A Level' },
    { code: 'CA', name: 'Canada', range: 'KS2 – A Level' },
    { code: 'NG', name: 'Nigeria', range: 'KS2 – A Level' },
];

const articles = [
    {
        category: 'Exam preparation',
        title: 'How to Prepare for the 11+ From Home',
        body: 'A practical routine that builds skills and confidence without the stress.',
    },
    {
        category: 'Study skills',
        title: '5 Habits That Build Confident Learners',
        body: 'Small daily changes that make a big difference.',
    },
    {
        category: 'Skills beyond classroom',
        title: 'Why Public Speaking Matters Early',
        body: 'How speaking skills support every subject.',
    },
];

const events: { icon: IconName; title: string; body: string; cta: string }[] = [
    {
        icon: 'flag',
        title: 'Summer Leadership Bootcamp',
        body: 'Join our next leadership and excellence bootcamp for young learners.',
        cta: 'Register now',
    },
    {
        icon: 'users',
        title: 'The Future Is Now: School Outreach',
        body: 'See highlights from our recent school visit and skills workshop.',
        cta: 'Read more',
    },
    {
        icon: 'trophy',
        title: 'Jerrygreat Academy Quiz Competition',
        body: 'View our calendar for seminars, quizzes and special learning events.',
        cta: 'View events',
    },
];

const tutorPerks = [
    { title: 'Flexible schedule', body: 'Teach online from anywhere.' },
    {
        title: 'Supportive community',
        body: 'Join a purpose-driven team of educators.',
    },
    {
        title: 'Real impact',
        body: 'See your students grow in grades and confidence.',
    },
    {
        title: 'Your own pace',
        body: 'Set your own schedule and add your own meeting links.',
    },
];

const faqs = [
    {
        question: 'What programmes do you offer?',
        answer: 'We offer KS1, KS2, KS3, GCSE and A Level programmes, plus focused 11+ exam preparation. Learners can add enrichment programmes such as chess, music, coding and public speaking.',
    },
    {
        question: 'Is the tutoring online?',
        answer: 'Yes. Every lesson is live and online, so your child can learn from anywhere with a laptop or tablet and an internet connection.',
    },
    {
        question: 'Do you follow the UK curriculum?',
        answer: 'Yes. Our programmes follow the UK curriculum from KS1 to A Level, including SATs, 11+ and GCSE exam preparation, for learners in the UK, Canada and Nigeria.',
    },
    {
        question: 'How do I register my child?',
        answer: 'Send us an enquiry or book a free trial. We’ll match your child with the right tutor and set up a learning plan, then you can create a parent account to follow their progress.',
    },
    {
        question: 'Can my child join more than one programme?',
        answer: 'Yes. Learners can combine an academic programme with one or more enrichment programmes. Tell us what your child is interested in and we’ll suggest a schedule.',
    },
];

const enquiryTypes = [
    'Book a free trial',
    'Academic programmes',
    'Skills beyond the classroom',
    'Events and bootcamps',
    'General enquiry',
];

/** Builds a mailto link so the enquiry opens, ready to send, in the visitor's own email app. */
function mailtoUrl(subject: string, body: string): string {
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** A text field's value from submitted form data, or an empty string. */
function fieldText(form: FormData, name: string): string {
    const value = form.get(name);

    return typeof value === 'string' ? value.trim() : '';
}

const container = 'mx-auto w-full max-w-[1200px] px-4 sm:px-6';

const goldButton =
    'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-secondary-80 px-6 text-sm font-semibold whitespace-nowrap text-primary-10 transition-colors hover:bg-secondary-90';
const purpleButton =
    'inline-flex h-11 items-center justify-center gap-2 rounded-full bg-tertiary-20 px-6 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-tertiary-30';

function Eyebrow({
    children,
    onDark = false,
}: {
    children: ReactNode;
    onDark?: boolean;
}) {
    return (
        <p
            className={cn(
                'text-xs font-semibold tracking-[0.14em] uppercase',
                onDark ? 'text-secondary-80' : 'text-secondary-40',
            )}
        >
            {children}
        </p>
    );
}

function Heading({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <h2
            className={cn(
                'font-display text-3xl leading-tight font-extrabold tracking-tight text-primary-10 sm:text-4xl lg:text-[2.75rem]',
                className,
            )}
        >
            {children}
        </h2>
    );
}

function CheckItem({ children }: { children: ReactNode }) {
    return (
        <li className="flex items-start gap-3">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary-80 text-primary-10">
                <Icon name="check" className="size-3" />
            </span>
            <span>{children}</span>
        </li>
    );
}

function ArrowLink({
    href,
    children,
    onDark = false,
}: {
    href: string;
    children: ReactNode;
    onDark?: boolean;
}) {
    return (
        <a
            href={href}
            className={cn(
                'inline-flex items-center gap-2 text-sm font-semibold hover:underline',
                onDark ? 'text-secondary-80' : 'text-tertiary-20',
            )}
        >
            {children}
            <Icon name="arrow-right" className="size-4" />
        </a>
    );
}

function ContactForm() {
    const [sent, setSent] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const enquiryType = fieldText(form, 'enquiry_type');
        const subject = fieldText(form, 'subject') || enquiryType;
        const body = [
            `Name: ${fieldText(form, 'name')}`,
            `Email: ${fieldText(form, 'email')}`,
            `Enquiry type: ${enquiryType}`,
            '',
            fieldText(form, 'message'),
        ].join('\n');

        window.location.href = mailtoUrl(subject, body);
        setSent(true);
    }

    const field =
        'h-11 w-full rounded-lg border border-primary-90 bg-white px-3.5 text-sm text-primary-10 focus:border-tertiary-40';

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-xs font-semibold text-primary-10">
                    Your name
                    <input
                        name="name"
                        required
                        autoComplete="name"
                        className={field}
                    />
                </label>
                <label className="flex flex-col gap-1.5 text-xs font-semibold text-primary-10">
                    Your email
                    <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className={field}
                    />
                </label>
            </div>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-primary-10">
                Enquiry type
                <select
                    name="enquiry_type"
                    className={cn(
                        field,
                        'appearance-none select-chevron pr-10',
                    )}
                >
                    {enquiryTypes.map((type) => (
                        <option key={type}>{type}</option>
                    ))}
                </select>
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-primary-10">
                Subject
                <input name="subject" className={field} />
            </label>
            <label className="flex flex-col gap-1.5 text-xs font-semibold text-primary-10">
                Your message
                <textarea
                    name="message"
                    required
                    rows={4}
                    className={cn(field, 'h-auto py-3')}
                />
            </label>
            <div className="flex flex-wrap items-center gap-4">
                <button
                    type="submit"
                    className={cn(purpleButton, 'self-start')}
                >
                    Send Message
                    <Icon name="arrow-right" className="size-4" />
                </button>
                {sent && (
                    <p role="status" className="text-sm text-neutral-40">
                        Your email app should open with your message ready to
                        send.
                    </p>
                )}
            </div>
        </form>
    );
}

function NewsletterForm() {
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const email = fieldText(new FormData(event.currentTarget), 'email');
        window.location.href = mailtoUrl(
            'Newsletter subscription',
            `Please add ${email} to the Jerrygreat Academy mailing list.`,
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md"
        >
            <label className="sr-only" htmlFor="newsletter-email">
                Your email
            </label>
            <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="h-11 flex-1 rounded-full border border-secondary-90 bg-white px-5 text-sm text-primary-10"
            />
            <button type="submit" className={purpleButton}>
                Subscribe
            </button>
        </form>
    );
}

export default function Welcome({ canRegister }: { canRegister: boolean }) {
    const { auth } = usePage().props;
    const revealRef = useReveal<HTMLDivElement>();
    const [menuOpen, setMenuOpen] = useState(false);

    const portalHref = auth.user ? dashboard() : login();
    const admissionHref = auth.user
        ? dashboard()
        : canRegister
          ? register()
          : login();

    return (
        <>
            <Head title="Building Trailblazers for Future Impact" />
            <div
                ref={revealRef}
                className="min-h-screen bg-white font-sans text-primary-10"
            >
                {/* Top bar */}
                <div className="bg-primary-10 text-white">
                    <div
                        className={cn(
                            container,
                            'flex flex-col gap-2 py-2.5 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between',
                        )}
                    >
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                                <a
                                    href={`mailto:${CONTACT_EMAIL}`}
                                    className="inline-flex items-center gap-2 hover:text-secondary-80"
                                >
                                    <Icon
                                        name="mail"
                                        className="size-3.5 text-secondary-80"
                                    />
                                    {CONTACT_EMAIL}
                                </a>
                                <a
                                    href={CONTACT_PHONE_HREF}
                                    className="inline-flex items-center gap-2 hover:text-secondary-80"
                                >
                                    <Icon
                                        name="phone"
                                        className="size-3.5 text-secondary-80"
                                    />
                                    {CONTACT_PHONE}
                                </a>
                            </div>
                            <nav
                                aria-label="Portals"
                                className="flex flex-wrap gap-2"
                            >
                                {portals.map((portal) => (
                                    <Link
                                        key={portal}
                                        href={portalHref}
                                        className="rounded-full border border-white/30 px-3 py-1 font-semibold hover:bg-white/10"
                                    >
                                        {portal}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                        <p className="font-medium text-secondary-80">
                            Online tutoring for learners in the UK, Canada &amp;
                            Nigeria
                        </p>
                    </div>
                </div>

                {/* Header */}
                <header className="sticky top-0 z-30 border-b border-primary-95 bg-white/95 backdrop-blur">
                    <div
                        className={cn(
                            container,
                            'flex items-center justify-between gap-6 py-4',
                        )}
                    >
                        <Link href="/" aria-label="Jerrygreat Academy home">
                            <AppLogoImage className="w-32 sm:w-36" />
                        </Link>
                        <nav
                            aria-label="Main"
                            className="hidden items-center gap-6 text-sm font-medium xl:flex"
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="hover:text-tertiary-40"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                        <div className="flex items-center gap-3">
                            <a
                                href="#contact"
                                className={cn(
                                    goldButton,
                                    'hidden sm:inline-flex',
                                )}
                            >
                                Book a Free Trial
                            </a>
                            <button
                                type="button"
                                aria-expanded={menuOpen}
                                aria-controls="mobile-menu"
                                aria-label={
                                    menuOpen ? 'Close menu' : 'Open menu'
                                }
                                onClick={() => setMenuOpen((open) => !open)}
                                className="flex size-11 items-center justify-center rounded-full border border-primary-90 xl:hidden"
                            >
                                <Icon name={menuOpen ? 'close' : 'menu'} />
                            </button>
                        </div>
                    </div>
                    {menuOpen && (
                        <nav
                            id="mobile-menu"
                            aria-label="Main"
                            className="border-t border-primary-95 xl:hidden"
                        >
                            <div
                                className={cn(container, 'flex flex-col py-3')}
                            >
                                {navLinks.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="rounded-lg px-2 py-3 text-sm font-medium hover:bg-primary-95"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                                <a
                                    href="#contact"
                                    onClick={() => setMenuOpen(false)}
                                    className={cn(goldButton, 'mt-2 sm:hidden')}
                                >
                                    Book a Free Trial
                                </a>
                            </div>
                        </nav>
                    )}
                </header>

                <main>
                    {/* Hero */}
                    <section className="relative overflow-hidden bg-tertiary-key pb-28 text-white sm:pb-36">
                        <span
                            aria-hidden="true"
                            className="absolute -top-24 -right-24 size-72 animate-drift rounded-full bg-tertiary-20 sm:size-96"
                        />
                        <span
                            aria-hidden="true"
                            className="absolute top-1/2 -left-40 size-96 rounded-full border border-white/5"
                        />
                        <div
                            className={cn(
                                container,
                                'relative grid items-center gap-10 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-20',
                            )}
                        >
                            <div data-reveal className="flex flex-col gap-6">
                                <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-[4rem]">
                                    Building Trailblazers for{' '}
                                    <span className="text-secondary-80">
                                        Future Impact
                                    </span>
                                </h1>
                                <p className="max-w-xl text-base leading-7 text-primary-90 sm:text-lg">
                                    Expert online tutoring that drives academic
                                    excellence, builds confidence and equips
                                    learners with future-ready skills for a
                                    rapidly changing world.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <a href="#contact" className={goldButton}>
                                        Book a Free Trial
                                        <Icon
                                            name="arrow-right"
                                            className="size-4"
                                        />
                                    </a>
                                    <a
                                        href="#programmes"
                                        className="inline-flex h-11 items-center justify-center rounded-full border border-white/60 px-6 text-sm font-semibold hover:bg-white/10"
                                    >
                                        Explore Programmes
                                    </a>
                                </div>
                                <ul className="flex flex-col gap-2.5 text-sm text-primary-90">
                                    {heroPoints.map((point) => (
                                        <CheckItem key={point}>
                                            {point}
                                        </CheckItem>
                                    ))}
                                </ul>
                            </div>
                            <div
                                data-reveal="zoom"
                                className="flex flex-col gap-3"
                            >
                                <img
                                    src="/images/home/hero-tutor-and-student.jpg"
                                    alt="A smiling tutor guides a student through a lesson on a laptop"
                                    width={1160}
                                    height={700}
                                    className="aspect-[16/10] w-full rounded-2xl object-cover shadow-raised"
                                />
                                <div
                                    data-reveal-stagger
                                    className="grid grid-cols-3 gap-2 sm:gap-3"
                                >
                                    {heroFacts.map((fact) => (
                                        <div
                                            key={fact.value}
                                            className="rounded-xl border border-white/15 bg-white/5 p-3 sm:p-4"
                                        >
                                            <p className="text-sm font-bold sm:text-base">
                                                {fact.value}
                                            </p>
                                            <p className="mt-1 text-[0.7rem] leading-snug text-primary-80 sm:text-xs">
                                                {fact.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Pillars */}
                    <section
                        aria-label="What we offer"
                        className={cn(
                            container,
                            'relative z-10 -mt-20 sm:-mt-24',
                        )}
                    >
                        <div
                            data-reveal-stagger
                            className="grid grid-cols-2 gap-6 rounded-3xl bg-white p-5 shadow-raised sm:p-8 lg:grid-cols-4"
                        >
                            {pillars.map((pillar) => (
                                <div
                                    key={pillar.title}
                                    className="flex flex-col items-center gap-3 text-center"
                                >
                                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary-95 text-tertiary-30">
                                        <Icon name={pillar.icon} />
                                    </span>
                                    <h3 className="text-base font-bold">
                                        {pillar.title}
                                    </h3>
                                    <p className="max-w-[16rem] text-sm text-neutral-40">
                                        {pillar.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* About */}
                    <section
                        id="about"
                        className={cn(
                            container,
                            'grid scroll-mt-24 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16',
                        )}
                    >
                        <div data-reveal="left" className="relative pt-3 pl-3">
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 -top-0 -left-0 h-full w-[96%] rounded-3xl bg-secondary-90"
                            />
                            <img
                                src="/images/home/about-tutor-and-student.jpg"
                                alt="A tutor and a student smiling together at a laptop"
                                width={860}
                                height={590}
                                loading="lazy"
                                className="relative aspect-[4/3] w-full rounded-3xl object-cover"
                            />
                        </div>
                        <div
                            data-reveal="right"
                            className="flex flex-col gap-5"
                        >
                            <Eyebrow>About us</Eyebrow>
                            <Heading>About Jerrygreat Academy</Heading>
                            <p className="text-base leading-7 text-neutral-40">
                                Jerrygreat Academy is a leading online tutoring
                                and enrichment academy committed to helping
                                learners achieve academic excellence, build
                                strong character and develop essential life
                                skills.
                            </p>
                            <p className="self-start rounded-lg bg-secondary-95 px-4 py-2.5 font-bold text-tertiary-20">
                                Building Trailblazers for Future Impact.
                            </p>
                            <ul className="flex flex-col gap-3 text-sm">
                                {aboutPoints.map((point) => (
                                    <CheckItem key={point}>{point}</CheckItem>
                                ))}
                            </ul>
                            <a
                                href="#programmes"
                                className={cn(purpleButton, 'self-start')}
                            >
                                Learn More About Us
                                <Icon name="arrow-right" className="size-4" />
                            </a>
                        </div>
                    </section>

                    {/* Programmes */}
                    <section
                        id="programmes"
                        className="scroll-mt-24 bg-primary-95 py-16 sm:py-24"
                    >
                        <div className={cn(container, 'flex flex-col gap-10')}>
                            <div
                                data-reveal
                                className="flex flex-col items-center gap-3 text-center"
                            >
                                <Eyebrow>Academic programmes</Eyebrow>
                                <Heading>Our Academic Programmes</Heading>
                                <p className="text-neutral-40">
                                    Structured learning programmes that support
                                    academic success at every stage.
                                </p>
                            </div>
                            <div
                                data-reveal-stagger
                                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                            >
                                {programmes.map((programme) => (
                                    <article
                                        key={programme.title}
                                        className="flex flex-col gap-3 rounded-2xl border border-primary-90 bg-white p-6"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="rounded-lg bg-primary-95 px-3 py-1.5 font-display text-xl font-extrabold text-tertiary-30">
                                                {programme.badge}
                                            </span>
                                            <span className="text-[0.7rem] font-semibold tracking-[0.08em] text-neutral-40 uppercase">
                                                {programme.range}
                                            </span>
                                        </div>
                                        <h3 className="mt-2 text-lg font-bold">
                                            {programme.title}
                                        </h3>
                                        <p className="flex-1 text-sm leading-6 text-neutral-40">
                                            {programme.body}
                                        </p>
                                        <ArrowLink href="#contact">
                                            Enquire
                                        </ArrowLink>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Subjects */}
                    <section
                        className={cn(
                            container,
                            'flex flex-col gap-10 py-16 sm:py-24',
                        )}
                    >
                        <div
                            data-reveal
                            className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
                        >
                            <div className="flex flex-col gap-3">
                                <Eyebrow>Subjects</Eyebrow>
                                <Heading>Our Subjects</Heading>
                            </div>
                            <p className="max-w-sm text-neutral-40">
                                Core and enrichment subjects taught by
                                experienced tutors.
                            </p>
                        </div>
                        <div
                            data-reveal-stagger
                            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5"
                        >
                            {subjects.map((subject) => (
                                <article
                                    key={subject.title}
                                    className="flex flex-col gap-3 rounded-2xl border border-primary-90 p-5"
                                >
                                    <span className="flex size-10 items-center justify-center rounded-lg bg-tertiary-20 text-secondary-80">
                                        <Icon name={subject.icon} />
                                    </span>
                                    <h3 className="text-lg font-bold">
                                        {subject.title}
                                    </h3>
                                    <p className="text-xs leading-5 text-neutral-40">
                                        {subject.body}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </section>

                    {/* Skills */}
                    <section
                        id="skills"
                        className={cn(container, 'scroll-mt-24 pb-16 sm:pb-24')}
                    >
                        <div className="relative grid gap-10 overflow-hidden rounded-3xl bg-tertiary-key p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.6fr]">
                            <span
                                aria-hidden="true"
                                className="absolute -top-20 -right-20 size-64 animate-drift rounded-full bg-tertiary-30/50"
                            />
                            <div
                                data-reveal
                                className="relative flex flex-col gap-5"
                            >
                                <Eyebrow onDark>Enrichment</Eyebrow>
                                <Heading className="text-white">
                                    Skills Beyond the Classroom
                                </Heading>
                                <p className="text-primary-90">
                                    Enrichment programmes that develop
                                    creativity, leadership and real-world skills
                                    that prepare learners for the future.
                                </p>
                                <a
                                    href="#contact"
                                    className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-secondary-80 px-6 text-sm font-semibold text-secondary-80 hover:bg-white/5"
                                >
                                    Explore Skills Programmes
                                    <Icon
                                        name="arrow-right"
                                        className="size-4"
                                    />
                                </a>
                            </div>
                            <ul
                                data-reveal-stagger
                                className="relative grid grid-cols-2 gap-3 sm:grid-cols-3"
                            >
                                {skills.map((skill) => (
                                    <li
                                        key={skill.title}
                                        className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                                    >
                                        <span className="flex size-9 items-center justify-center rounded-full bg-secondary-80 text-primary-10">
                                            <Icon
                                                name={skill.icon}
                                                className="size-4.5"
                                            />
                                        </span>
                                        <span className="font-bold">
                                            {skill.title}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Online classroom */}
                    <section
                        id="online-classroom"
                        className="scroll-mt-24 bg-primary-95 py-16 sm:py-24"
                    >
                        <div
                            className={cn(
                                container,
                                'grid items-center gap-12 lg:grid-cols-2',
                            )}
                        >
                            <div data-reveal className="flex flex-col gap-5">
                                <Eyebrow>Learn online</Eyebrow>
                                <Heading>
                                    A classroom that comes to your home
                                </Heading>
                                <p className="text-neutral-40">
                                    Expert tutors, a personalised plan and live
                                    lessons, all online and built around your
                                    child.
                                </p>
                                <ul className="flex flex-col gap-5">
                                    {onlineFeatures.map((feature) => (
                                        <li
                                            key={feature.title}
                                            className="flex gap-4"
                                        >
                                            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary-90 bg-white text-tertiary-30">
                                                <Icon
                                                    name={feature.icon}
                                                    className="size-4.5"
                                                />
                                            </span>
                                            <div>
                                                <h3 className="font-bold">
                                                    {feature.title}
                                                </h3>
                                                <p className="mt-1 text-sm text-neutral-40">
                                                    {feature.body}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href="#contact"
                                    className={cn(goldButton, 'self-start')}
                                >
                                    Try a Lesson
                                    <Icon
                                        name="arrow-right"
                                        className="size-4"
                                    />
                                </a>
                            </div>
                            <div
                                data-reveal="right"
                                className="flex flex-col gap-5 rounded-3xl border border-primary-90 bg-white p-5 shadow-raised sm:p-6"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <p className="font-bold">
                                        Maths quiz platform
                                    </p>
                                    <span className="rounded-full bg-primary-95 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.08em] text-tertiary-30 uppercase">
                                        Years 3–9
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-2.5">
                                    {quizTopics.map((topic) => (
                                        <span
                                            key={topic}
                                            className="rounded-lg bg-tertiary-20 px-4 py-3 text-sm font-semibold text-white"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {quizLevels.map((level, index) => (
                                        <span
                                            key={level}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-primary-90 px-3 py-1 text-xs font-medium"
                                        >
                                            <span
                                                className="flex gap-0.5"
                                                aria-hidden="true"
                                            >
                                                {quizLevels.map((_, pip) => (
                                                    <span
                                                        key={pip}
                                                        className={cn(
                                                            'h-2.5 w-0.5 rounded-full',
                                                            pip <= index
                                                                ? 'bg-tertiary-20'
                                                                : 'bg-primary-90',
                                                        )}
                                                    />
                                                ))}
                                            </span>
                                            {level}
                                        </span>
                                    ))}
                                </div>
                                <hr className="border-primary-95" />
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <p className="font-bold">
                                        End-of-class report
                                    </p>
                                    <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-neutral-40 uppercase">
                                        Example · Year 6 fractions
                                    </p>
                                </div>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="rounded-xl bg-primary-95 p-4">
                                        <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-tertiary-30 uppercase">
                                            Tutor report
                                        </p>
                                        <p className="mt-2 text-sm leading-6">
                                            Good focus on equivalent fractions.
                                            Two students need more practice
                                            converting to decimals.
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-secondary-95 p-4">
                                        <p className="text-[0.7rem] font-semibold tracking-[0.08em] text-secondary-40 uppercase">
                                            Student report
                                        </p>
                                        <p className="mt-2 text-sm leading-6">
                                            The worked examples helped. I’d like
                                            more time on word problems.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* How learning works */}
                    <section
                        className={cn(
                            container,
                            'flex flex-col gap-10 py-16 sm:py-24',
                        )}
                    >
                        <div
                            data-reveal
                            className="flex flex-col items-center gap-3 text-center"
                        >
                            <Eyebrow>Getting started</Eyebrow>
                            <Heading>How Learning Works</Heading>
                            <p className="text-neutral-40">
                                A simple, flexible and effective learning
                                journey designed for busy families.
                            </p>
                        </div>
                        <ol
                            data-reveal-stagger
                            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                        >
                            {steps.map((step, index) => (
                                <li
                                    key={step.title}
                                    className="flex flex-col gap-2 rounded-b-2xl border-t-4 border-secondary-80 bg-primary-95/60 p-6"
                                >
                                    <span className="font-display text-4xl font-extrabold text-tertiary-30">
                                        {index + 1}
                                    </span>
                                    <h3 className="mt-2 text-lg font-bold">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm leading-6 text-neutral-40">
                                        {step.body}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* Why families choose us */}
                    <section className="bg-primary-95 py-16 sm:py-24">
                        <div className={cn(container, 'flex flex-col gap-10')}>
                            <div
                                data-reveal
                                className="flex flex-col items-center gap-3 text-center"
                            >
                                <Eyebrow>Why Jerrygreat</Eyebrow>
                                <Heading className="max-w-xl">
                                    Why Families Choose Jerrygreat
                                </Heading>
                            </div>
                            <div
                                data-reveal-stagger
                                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
                            >
                                {reasons.map((reason) => (
                                    <article
                                        key={reason.title}
                                        className="flex flex-col gap-3 rounded-2xl border border-primary-90 bg-white p-5"
                                    >
                                        <Icon
                                            name={reason.icon}
                                            className="size-6 text-secondary-50"
                                        />
                                        <h3 className="mt-2 font-bold">
                                            {reason.title}
                                        </h3>
                                        <p className="text-sm leading-6 text-neutral-40">
                                            {reason.body}
                                        </p>
                                    </article>
                                ))}
                            </div>
                            <dl
                                data-reveal-stagger
                                className="grid grid-cols-2 gap-8 rounded-3xl bg-tertiary-key px-6 py-10 text-center lg:grid-cols-4"
                            >
                                {stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="flex flex-col-reverse gap-2"
                                    >
                                        <dt className="text-sm text-primary-90">
                                            {stat.label}
                                        </dt>
                                        <dd className="font-display text-3xl font-extrabold text-secondary-80 sm:text-4xl">
                                            {stat.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>

                    {/* Our work */}
                    <section
                        className={cn(
                            container,
                            'flex flex-col gap-10 py-16 sm:py-24',
                        )}
                    >
                        <div
                            data-reveal
                            className="flex max-w-2xl flex-col gap-3"
                        >
                            <Eyebrow>Our work in action</Eyebrow>
                            <Heading>Learning That Makes an Impact</Heading>
                            <p className="text-neutral-40">
                                A snapshot of our work in action: online
                                classes, enrichment programmes, school outreach
                                and leadership seminars.
                            </p>
                        </div>
                        <div
                            data-reveal-stagger
                            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
                        >
                            {gallery.map((item) => (
                                <figure
                                    key={item.title}
                                    className="flex flex-col gap-3"
                                >
                                    <img
                                        src={item.src}
                                        alt=""
                                        width={570}
                                        height={700}
                                        loading="lazy"
                                        className="aspect-[4/5] w-full rounded-2xl object-cover"
                                    />
                                    <figcaption className="text-sm font-bold">
                                        {item.title}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>

                    {/* Family stories */}
                    <section
                        className={cn(
                            container,
                            'flex flex-col gap-10 pb-16 sm:pb-24',
                        )}
                    >
                        <div
                            data-reveal
                            className="flex flex-col items-center gap-3 text-center"
                        >
                            <Eyebrow>Family stories</Eyebrow>
                            <Heading>Hear It From Our Families</Heading>
                            <p className="text-neutral-40">
                                Short video stories from parents and students
                                about their Jerrygreat journey.
                            </p>
                        </div>
                        <div
                            data-reveal-stagger
                            className="grid gap-6 md:grid-cols-3"
                        >
                            {videoStories.map((story) => (
                                <article
                                    key={story.title}
                                    className="flex flex-col gap-3"
                                >
                                    <div
                                        className={cn(
                                            'relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl',
                                            story.panel,
                                        )}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={cn(
                                                'absolute rounded-full',
                                                story.circle,
                                            )}
                                        />
                                        <span className="absolute top-3 left-3 rounded-full bg-primary-10/60 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.1em] text-white uppercase">
                                            {story.kind}
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className="relative flex size-12 items-center justify-center rounded-full bg-secondary-80 text-primary-10"
                                        >
                                            <Icon
                                                name="play"
                                                className="size-4 fill-current"
                                            />
                                        </span>
                                    </div>
                                    <h3 className="font-display text-lg font-bold">
                                        {story.title}
                                    </h3>
                                    <p className="-mt-2 text-xs text-neutral-40">
                                        {story.by}
                                    </p>
                                </article>
                            ))}
                        </div>
                        <div
                            data-reveal-stagger
                            className="grid gap-6 md:grid-cols-3"
                        >
                            {testimonials.map((testimonial) => (
                                <figure
                                    key={testimonial.quote}
                                    className="flex flex-col gap-4 rounded-2xl bg-primary-95 p-6"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="font-display text-4xl leading-none font-extrabold text-secondary-80"
                                    >
                                        “
                                    </span>
                                    <blockquote className="flex-1 text-sm leading-6 text-neutral-40">
                                        {testimonial.quote}
                                    </blockquote>
                                    <figcaption className="text-sm font-bold text-tertiary-30">
                                        {testimonial.by}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </section>

                    {/* Countries */}
                    <section className="bg-tertiary-key py-12 text-white">
                        <div
                            className={cn(
                                container,
                                'grid items-center gap-8 lg:grid-cols-[1fr_2fr]',
                            )}
                        >
                            <h2
                                data-reveal
                                className="font-display text-3xl leading-tight font-extrabold"
                            >
                                Supporting Learners Across Three Countries
                            </h2>
                            <ul
                                data-reveal-stagger
                                className="grid gap-3 sm:grid-cols-3"
                            >
                                {countries.map((country) => (
                                    <li
                                        key={country.code}
                                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                                    >
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-80 text-xs font-bold text-primary-10">
                                            {country.code}
                                        </span>
                                        <span>
                                            <span className="block font-bold">
                                                {country.name}
                                            </span>
                                            <span className="text-xs text-primary-80">
                                                {country.range}
                                            </span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Blog */}
                    <section
                        id="blog"
                        className={cn(
                            container,
                            'flex scroll-mt-24 flex-col gap-8 py-16 sm:py-24',
                        )}
                    >
                        <div data-reveal className="flex flex-col gap-3">
                            <Eyebrow>Blog</Eyebrow>
                            <Heading>From the Blog</Heading>
                            <p className="text-neutral-40">
                                Study tips, exam guidance and ideas to help your
                                child thrive.
                            </p>
                        </div>
                        <div
                            data-reveal-stagger
                            className="grid gap-5 md:grid-cols-3"
                        >
                            {articles.map((article) => (
                                <article
                                    key={article.title}
                                    className="flex flex-col overflow-hidden rounded-2xl border border-primary-90"
                                >
                                    <p className="bg-primary-95 px-5 py-4 text-[0.7rem] font-semibold tracking-[0.1em] text-tertiary-30 uppercase">
                                        {article.category}
                                    </p>
                                    <div className="flex flex-1 flex-col gap-2 p-5">
                                        <h3 className="text-lg leading-snug font-bold">
                                            {article.title}
                                        </h3>
                                        <p className="flex-1 text-sm text-neutral-40">
                                            {article.body}
                                        </p>
                                        <p className="mt-2 text-xs font-semibold tracking-[0.08em] text-neutral-40 uppercase">
                                            Article coming soon
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div
                            data-reveal
                            className="flex flex-col gap-5 rounded-2xl bg-secondary-95 p-6 lg:flex-row lg:items-center lg:justify-between"
                        >
                            <div>
                                <h3 className="font-display text-xl font-bold">
                                    Get tips in your inbox
                                </h3>
                                <p className="mt-1 text-sm text-neutral-40">
                                    New articles and academy news, straight to
                                    you.
                                </p>
                            </div>
                            <NewsletterForm />
                        </div>
                    </section>

                    {/* Events */}
                    <section
                        id="events"
                        className="scroll-mt-24 bg-primary-95 py-16 sm:py-24"
                    >
                        <div className={cn(container, 'flex flex-col gap-8')}>
                            <div
                                data-reveal
                                className="flex max-w-xl flex-col gap-3"
                            >
                                <Eyebrow>Events</Eyebrow>
                                <Heading>Latest News &amp; Events</Heading>
                                <p className="text-neutral-40">
                                    Stay updated on our seminars, bootcamps,
                                    competitions and academy activities.
                                </p>
                            </div>
                            <div
                                data-reveal-stagger
                                className="grid gap-5 md:grid-cols-3"
                            >
                                {events.map((event) => (
                                    <article
                                        key={event.title}
                                        className="flex flex-col gap-3 rounded-2xl bg-white p-6"
                                    >
                                        <span className="flex size-10 items-center justify-center rounded-full bg-tertiary-20 text-secondary-80">
                                            <Icon
                                                name={event.icon}
                                                className="size-4.5"
                                            />
                                        </span>
                                        <h3 className="mt-2 text-lg leading-snug font-bold">
                                            {event.title}
                                        </h3>
                                        <p className="flex-1 text-sm text-neutral-40">
                                            {event.body}
                                        </p>
                                        <ArrowLink href="#contact">
                                            {event.cta}
                                        </ArrowLink>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* For tutors */}
                    <section
                        id="tutors"
                        className={cn(container, 'scroll-mt-24 py-16 sm:py-24')}
                    >
                        <div className="relative grid gap-8 overflow-hidden rounded-3xl bg-tertiary-20 p-6 text-white sm:p-10 lg:grid-cols-2">
                            <span
                                aria-hidden="true"
                                className="absolute -bottom-24 -left-16 size-64 animate-drift rounded-full bg-tertiary-30/60"
                            />
                            <div
                                data-reveal
                                className="relative flex flex-col gap-5"
                            >
                                <Eyebrow onDark>For tutors</Eyebrow>
                                <Heading className="text-white">
                                    Teach with Jerrygreat
                                </Heading>
                                <p className="text-primary-90">
                                    Share what you love, inspire young learners
                                    and help build the next generation of
                                    trailblazers.
                                </p>
                                <Link
                                    href={tutorsJoin()}
                                    className={cn(goldButton, 'self-start')}
                                >
                                    Apply as a Tutor
                                    <Icon
                                        name="arrow-right"
                                        className="size-4"
                                    />
                                </Link>
                            </div>
                            <ul
                                data-reveal-stagger
                                className="relative grid gap-3 sm:grid-cols-2"
                            >
                                {tutorPerks.map((perk) => (
                                    <li
                                        key={perk.title}
                                        className="rounded-xl border border-white/15 bg-white/5 p-5"
                                    >
                                        <p className="font-bold">
                                            {perk.title}
                                        </p>
                                        <p className="mt-1.5 text-sm text-primary-90">
                                            {perk.body}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* CTA band */}
                    <section className="relative overflow-hidden bg-secondary-80 py-16 sm:py-20">
                        <span
                            aria-hidden="true"
                            className="absolute -top-16 -right-16 size-72 animate-drift rounded-full bg-secondary-90/60"
                        />
                        <div
                            data-reveal
                            className={cn(
                                container,
                                'relative flex flex-col items-center gap-5 text-center',
                            )}
                        >
                            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                                Your child’s best term starts here
                            </h2>
                            <p className="max-w-lg text-primary-20">
                                Meet a tutor, see the difference and give your
                                child the confidence to excel.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <a
                                    href="#contact"
                                    className="inline-flex h-11 items-center rounded-full bg-primary-10 px-6 text-sm font-semibold text-white hover:bg-primary-20"
                                >
                                    Book a Free Trial
                                </a>
                                <Link
                                    href={admissionHref}
                                    className="inline-flex h-11 items-center rounded-full border border-primary-10 px-6 text-sm font-semibold hover:bg-secondary-90"
                                >
                                    Apply for Admission
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* FAQ and contact */}
                    <section
                        className={cn(
                            container,
                            'grid gap-12 py-16 sm:py-24 lg:grid-cols-2',
                        )}
                    >
                        <div data-reveal="left" className="flex flex-col gap-5">
                            <Eyebrow>FAQs</Eyebrow>
                            <Heading>Frequently Asked Questions</Heading>
                            <p className="text-neutral-40">
                                Find quick answers to common questions.
                            </p>
                            <div
                                data-reveal-stagger
                                className="flex flex-col gap-3"
                            >
                                {faqs.map((faq, index) => (
                                    <details
                                        key={faq.question}
                                        open={index === 0}
                                        className="group rounded-xl border border-primary-90 px-5 py-4"
                                    >
                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                                            {faq.question}
                                            <Icon
                                                name="chevron-down"
                                                className="size-4 transition-transform group-open:rotate-180"
                                            />
                                        </summary>
                                        <p className="mt-3 text-sm leading-6 text-neutral-40">
                                            {faq.answer}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>
                        <div
                            data-reveal="right"
                            id="contact"
                            className="flex scroll-mt-24 flex-col gap-5 self-start rounded-3xl bg-primary-95 p-6 sm:p-8"
                        >
                            <Eyebrow>Contact</Eyebrow>
                            <Heading className="-mt-2 text-3xl sm:text-3xl lg:text-4xl">
                                Get in Touch
                            </Heading>
                            <p className="text-sm text-neutral-40">
                                Have a question or want to learn more? Send us a
                                message and we’ll get back to you.
                            </p>
                            <ContactForm />
                            <hr className="border-primary-90" />
                            <ul className="flex flex-col gap-4">
                                {(
                                    [
                                        {
                                            icon: 'mail',
                                            label: 'Email',
                                            value: CONTACT_EMAIL,
                                            href: `mailto:${CONTACT_EMAIL}`,
                                        },
                                        {
                                            icon: 'phone',
                                            label: 'Phone / WhatsApp',
                                            value: CONTACT_PHONE,
                                            href: CONTACT_PHONE_HREF,
                                        },
                                        {
                                            icon: 'map-pin',
                                            label: 'Location',
                                            value: 'Online (learn from anywhere)',
                                            href: null,
                                        },
                                    ] as const
                                ).map((item) => (
                                    <li
                                        key={item.label}
                                        className="flex items-center gap-3"
                                    >
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tertiary-20 text-secondary-80">
                                            <Icon
                                                name={item.icon}
                                                className="size-4"
                                            />
                                        </span>
                                        <span>
                                            <span className="block text-xs text-neutral-40">
                                                {item.label}
                                            </span>
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    className="font-bold hover:underline"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <span className="font-bold">
                                                    {item.value}
                                                </span>
                                            )}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-primary-10 text-primary-90">
                    <div
                        className={cn(
                            container,
                            'grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]',
                        )}
                    >
                        <div className="flex flex-col gap-4">
                            <AppLogoImage onDark className="w-40 self-start" />
                            <p className="max-w-sm text-sm leading-6">
                                A leading online tutoring and enrichment academy
                                that nurtures academic excellence, builds
                                confidence and equips learners with future-ready
                                skills.
                            </p>
                        </div>
                        <nav
                            aria-label="Quick links"
                            className="flex flex-col gap-3 text-sm"
                        >
                            <p className="font-display font-bold text-secondary-80">
                                Quick Links
                            </p>
                            {navLinks
                                .filter((link) => link.href !== '#tutors')
                                .map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        className="hover:text-white"
                                    >
                                        {link.label === 'About'
                                            ? 'About Us'
                                            : link.label}
                                    </a>
                                ))}
                        </nav>
                        <div className="flex flex-col gap-3 text-sm">
                            <p className="font-display font-bold text-secondary-80">
                                Our Programmes
                            </p>
                            {[
                                'KS1 · KS2 · KS3',
                                'GCSE',
                                'A Level',
                                '11+ Exam Preparation',
                            ].map((item) => (
                                <a
                                    key={item}
                                    href="#programmes"
                                    className="hover:text-white"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                        <nav
                            aria-label="Portals"
                            className="flex flex-col gap-3 text-sm"
                        >
                            <p className="font-display font-bold text-secondary-80">
                                Portals
                            </p>
                            {portals.map((portal) => (
                                <Link
                                    key={portal}
                                    href={portalHref}
                                    className="hover:text-white"
                                >
                                    {portal}
                                </Link>
                            ))}
                        </nav>
                        <div className="flex flex-col gap-3 text-sm">
                            <p className="font-display font-bold text-secondary-80">
                                Get in Touch
                            </p>
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="hover:text-white"
                            >
                                {CONTACT_EMAIL}
                            </a>
                            <a
                                href={CONTACT_PHONE_HREF}
                                className="hover:text-white"
                            >
                                {CONTACT_PHONE}
                            </a>
                            <p>Online (learn from anywhere)</p>
                        </div>
                    </div>
                    <div
                        className={cn(
                            container,
                            'flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs sm:flex-row',
                        )}
                    >
                        <p>
                            © {new Date().getFullYear()} Jerrygreat Academy. All
                            rights reserved.
                        </p>
                        <p className="font-display text-sm font-bold text-secondary-80">
                            The Future Is Now
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
