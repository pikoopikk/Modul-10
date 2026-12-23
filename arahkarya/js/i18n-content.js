/* ==========================================================================
   ArahKarya — i18n-content.js
   Terjemahan konten dinamis (dimensi, pertanyaan tes, jurusan, bidang,
   jalur karier, template rencana belajar, lowongan, forum, konsultasi,
   dan proyek studio) untuk Indonesia (id), English (en), dan Jawa (jv).
   Data kanonik di data.js & projects.js tetap utuh sehingga alur & logika
   perhitungan/filter tidak pernah berubah.
   ========================================================================== */
(function () {
  'use strict';
  const AK = (window.AK = window.AK || {});
  const i18n = AK.i18n;
  if (!i18n) return;

  const CONTENT = {
    en: {
      dataUpdated: '15 November 2026',
      dataSource: 'Internal summary by the ArahKarya team. Verify with official university sites and PDDikti before making decisions.',
      dims: {
        DES: 'Creative & Design',
        TEK: 'Technology & Logic',
        BIS: 'Business & Strategy',
        KOM: 'Communication & Content',
        DAT: 'Data & Research',
        SOS: 'Health & Social'
      },
      questions: [
        { text: 'Which activity do you enjoy most in your free time?', opts: ['Designing visuals or creating artwork', 'Exploring how apps or devices work', 'Writing, speaking, or creating content', 'Helping or caring for other people'] },
        { text: 'In a group project, what role do you usually take?', opts: ['Coming up with visual ideas and style', 'Planning schedules and dividing tasks', 'Collecting and checking data or facts', 'Mediating and listening to everyone'] },
        { text: 'Which school or college assignment do you like most?', opts: ['Logic puzzles or programming tasks', 'Presentations or essays', 'Research with tables and charts', 'Small business simulation projects'] },
        { text: 'When do you feel most proud?', opts: ['When my creation looks original and aesthetic', 'When a tricky technical problem is finally solved', 'When others are helped by what I did', 'When an idea actually runs and produces results'] },
        { text: 'What kind of content do you search for or watch most often?', opts: ['Design, illustration, and creative videos', 'Infographics and data analysis', 'Articles, podcasts, and stories', 'Tech and programming tutorials'] },
        { text: 'When facing a problem, you tend to…', opts: ['Look for data to find the root cause', 'Sketch several possible solutions', 'Ask how the people affected are feeling', 'Weigh the costs and benefits of each option'] },
        { text: 'Which learning style feels most comfortable for you?', opts: ['Seeing visual examples then trying it yourself', 'Tinkering hands-on until it works', 'Discussing and explaining ideas to others', 'Reading concise summaries packed with facts and figures'] },
        { text: 'What kind of workplace do you picture yourself in?', opts: ['A creative studio or design agency', 'A technology development team', 'Healthcare services, schools, or social organizations', 'A company or your own startup'] },
        { text: 'Which extracurricular activity appeals to you most?', opts: ['Journalism, MCing, or debate', 'Red Cross youth or volunteering', 'Robotics or computer club', 'Art, photography, or multimedia'] },
        { text: 'Which skill do you want to develop most?', opts: ['Leadership and strategy', 'Analytical and critical thinking', 'Storytelling and persuasion', 'Empathy and care for others'] },
        { text: 'If given a one-week project, you would choose to…', opts: ['Create a visual identity for a community', 'Build a simple app or website', 'Draft a small business plan', 'Run a short survey and analyze the findings'] },
        { text: 'You want people to know you as…', opts: ['A clear and engaging communicator', 'A reliable helper', 'A creator with distinctive work', 'A problem solver in technology'] }
      ],
      majors: {
        dkv: { name: 'Visual Communication Design', skills: ['Visual design', 'Typography', 'Illustration', 'Branding'], careers: ['UI/UX Designer', 'Graphic Designer', 'Art Director'] },
        ti: { name: 'Informatics / Computer Science', skills: ['Programming', 'Algorithms', 'Databases', 'Logic'], careers: ['Web Developer', 'Software Engineer', 'Quality Assurance'] },
        si: { name: 'Information Systems', skills: ['Systems analysis', 'Databases', 'Business processes', 'Project management'], careers: ['Business Analyst', 'System Analyst', 'Product Owner'] },
        ikom: { name: 'Communication Science', skills: ['Writing', 'Public speaking', 'Social media', 'Content production'], careers: ['Content Strategist', 'PR Specialist', 'Journalist'] },
        mnj: { name: 'Management / Business', skills: ['Strategy', 'Basic finance', 'Marketing', 'Leadership'], careers: ['Business Development', 'Marketing Specialist', 'Entrepreneur'] },
        sd: { name: 'Statistics / Data Science', skills: ['Statistics', 'Data analysis', 'Data programming', 'Data visualization'], careers: ['Data Analyst', 'Data Scientist', 'Researcher'] },
        psi: { name: 'Psychology', skills: ['Observation', 'Empathy', 'Behavioral research', 'Basic counseling'], careers: ['Psychologist (professional track)', 'HR Specialist', 'Behavioral Researcher'] },
        kes: { name: 'Public Health / Nursing', skills: ['Patient care', 'Health education', 'Teamwork', 'Case analysis'], careers: ['Nurse', 'Health Promotion Officer', 'Epidemiologist'] },
        pend: { name: 'Education', skills: ['Learning design', 'Communication', 'Evaluation', 'Educational technology'], careers: ['Teacher', 'Instructional Designer', 'Curriculum Developer'] }
      },
      levels: { Pemula: 'Beginner', Menengah: 'Intermediate' },
      jenjang: { 'SMA/SMK': 'High School', Mahasiswa: 'University', Umum: 'General' },
      fields: {
        'desain-grafis': {
          name: 'Graphic Design',
          desc: 'Composition, typography, color, and visual hierarchy to communicate messages through imagery.',
          skills: ['Composition', 'Typography', 'Color theory'],
          tools: ['Figma', 'Canva', 'Adobe Illustrator'],
          course: ['Intro to design principles', 'Color and basic typography', 'Poster creation practice', 'Asking for and applying feedback']
        },
        'pengembangan-web': {
          name: 'Web Development',
          desc: 'Programming logic, page structure, and fundamentals of HTML, CSS, and JavaScript.',
          skills: ['HTML & CSS', 'Programming logic', 'Basic JavaScript', 'Git'],
          tools: ['VS Code', 'Git & GitHub', 'Browser DevTools'],
          course: ['HTML page structure', 'Styling with CSS and Bootstrap', 'Interactivity with JavaScript', 'Saving projects on GitHub']
        },
        'analisis-bisnis': {
          name: 'Business Analysis',
          desc: 'Understanding user needs, setting priorities, and connecting problems with practical solutions.',
          skills: ['Needs analysis', 'Prioritization', 'Documentation'],
          tools: ['Spreadsheet', 'Flowcharts', 'Task board'],
          course: ['Identifying business problems', 'Writing user requirements', 'Prioritizing features', 'Presenting recommendations']
        },
        'konten-komunikasi': {
          name: 'Content & Communication',
          desc: 'Writing, storytelling, and crafting clear messages for social media and publications.',
          skills: ['Writing', 'Message framing', 'Social media'],
          tools: ['Notes app', 'Basic video editor', 'Content calendar'],
          course: ['Understanding target audience', 'Writing headlines and hooks', 'Designing a content calendar', 'Measuring engagement']
        },
        'analisis-data': {
          name: 'Data Analysis',
          desc: 'Spotting patterns in numbers and tables, then presenting them in clear, honest charts.',
          skills: ['Basic statistics', 'Spreadsheet', 'Data visualization', 'Critical thinking'],
          tools: ['Spreadsheet', 'Python (basics)', 'Looker Studio'],
          course: ['Understanding data types', 'Cleaning data in spreadsheets', 'Building honest charts', 'Communicating findings']
        },
        'studi-kasus-kesehatan': {
          name: 'Health Case Studies',
          desc: 'Understanding health and social care roles through simple scenarios, without medical advice.',
          skills: ['Observation', 'Empathy', 'Patient communication'],
          tools: ['Case notes', 'Ethics guidelines', 'Team discussion'],
          course: ['Roles of health workers', 'Ethics and privacy', 'Reading simple cases', 'Empathetic communication']
        }
      },
      careers: {
        'desain-grafis': {
          title: 'Graphic / UI-UX Designer',
          stages: [
            { t: 'Education', items: ['Vocational Multimedia / Visual Design high school', 'Bachelor\'s in Visual Design, Product Design, or Information Systems'] },
            { t: 'Skill building', items: ['Design principles & typography', 'Portfolio of 3–5 works', 'UX & user research basics'] },
            { t: 'Early career', items: ['Design intern', 'Junior Graphic Designer', 'Junior UI Designer'] },
            { t: 'Advanced career', items: ['Senior Designer', 'Product Designer', 'Art Director / UX Lead'] }
          ],
          majors: [['Visual Communication Design', 'Tinggi'], ['Information Systems', 'Sedang'], ['Informatics', 'Sedang']],
          activities: ['Creating posters, logos, and promotional assets', 'Designing app wireframes and prototypes', 'Reviewing and revising client feedback']
        },
        'pengembangan-web': {
          title: 'Web Developer',
          stages: [
            { t: 'Education', items: ['Vocational Software/Networking or High School', 'Bachelor\'s in Informatics, Information Systems, or IT Education'] },
            { t: 'Skill building', items: ['HTML, CSS, JavaScript', 'Git and GitHub', 'Personal web projects'] },
            { t: 'Early career', items: ['Developer intern', 'Junior Front-End Developer', 'Junior Web Developer'] },
            { t: 'Advanced career', items: ['Full-Stack Developer', 'Tech Lead', 'Software Architect'] }
          ],
          majors: [['Informatics / Computer Science', 'Tinggi'], ['Information Systems', 'Tinggi'], ['IT Education', 'Sedang']],
          activities: ['Writing and refactoring code', 'Testing and fixing bugs', 'Collaborating with designers and product teams']
        },
        'analisis-bisnis': {
          title: 'Business Analyst',
          stages: [
            { t: 'Education', items: ['High School or Business Vocational School', 'Bachelor\'s in Information Systems, Management, or Industrial Engineering'] },
            { t: 'Skill building', items: ['Requirements analysis', 'Process modeling', 'Presenting recommendations'] },
            { t: 'Early career', items: ['Analyst intern', 'Junior Business Analyst', 'Associate Product'] },
            { t: 'Advanced career', items: ['Senior Analyst', 'Product Manager', 'Management Consultant'] }
          ],
          majors: [['Information Systems', 'Tinggi'], ['Management / Business', 'Tinggi'], ['Industrial Engineering', 'Sedang']],
          activities: ['Interviewing users and stakeholders', 'Documenting requirements and priorities', 'Presenting recommendations to teams']
        },
        'konten-komunikasi': {
          title: 'Content & Communication Specialist',
          stages: [
            { t: 'Education', items: ['High School or Multimedia Vocational School', 'Bachelor\'s in Communication, Literature, or Education'] },
            { t: 'Skill building', items: ['Writing and editing', 'Social media and analytics', 'Basic photo or video production'] },
            { t: 'Early career', items: ['Content intern', 'Content Writer', 'Social Media Officer'] },
            { t: 'Advanced career', items: ['Content Strategist', 'Communication Manager', 'Editor'] }
          ],
          majors: [['Communication Science', 'Tinggi'], ['Education', 'Sedang'], ['Visual Communication Design', 'Sedang']],
          activities: ['Writing articles and scripts', 'Planning content calendars', 'Reading audience response and refining messages']
        },
        'analisis-data': {
          title: 'Data Analyst',
          stages: [
            { t: 'Education', items: ['Science High School or Vocational School', 'Bachelor\'s in Statistics, Data Science, or Informatics'] },
            { t: 'Skill building', items: ['Basic statistics', 'Spreadsheets and SQL', 'Data visualization'] },
            { t: 'Early career', items: ['Data intern', 'Junior Data Analyst', 'Business Intelligence Associate'] },
            { t: 'Advanced career', items: ['Senior Data Analyst', 'Data Scientist', 'Analytics Manager'] }
          ],
          majors: [['Statistics / Data Science', 'Tinggi'], ['Informatics / Computer Science', 'Sedang'], ['Information Systems', 'Sedang']],
          activities: ['Cleaning and processing datasets', 'Building dashboards and reports', 'Explaining insights to non-technical teams']
        },
        'studi-kasus-kesehatan': {
          title: 'Health & Social Care Worker',
          stages: [
            { t: 'Education', items: ['Science High School or Health Vocational School', 'Diploma/Bachelor\'s in Nursing, Public Health, or Psychology'] },
            { t: 'Skill building', items: ['Empathetic communication', 'Ethics and privacy', 'Supervised field practice'] },
            { t: 'Early career', items: ['Clinic volunteer or intern', 'Staff Nurse', 'Health Promotion Officer'] },
            { t: 'Advanced career', items: ['Specialist / professional track', 'Program Coordinator', 'Researcher or Educator'] }
          ],
          majors: [['Public Health / Nursing', 'Tinggi'], ['Psychology', 'Sedang'], ['Education', 'Rendah']],
          activities: ['Assisting and educating patients or communities', 'Recording and reviewing cases', 'Working across multidisciplinary teams']
        }
      },
      planWeeks: [
        { week: 1, title: 'Introduction', target: 'Understand the field overview and see if it sparks your interest.' },
        { week: 2, title: 'Core skills', target: 'Learn the foundational skills step by step.' },
        { week: 3, title: 'Practice', target: 'Try hands-on exercises and ask for feedback.' },
        { week: 4, title: 'Review & mini project', target: 'Wrap up your progress and decide your next step.' }
      ],
      planTemplate: function (fieldObj, locField) {
        const s = locField.skills;
        const tl = locField.tools;
        return [
          ['Read a job overview in ' + locField.name, 'Write down 3 exciting things and 3 doubts you have', 'Try the task simulation for ' + locField.name],
          ['Learn core skill: ' + s[0], 'Learn core skill: ' + (s[1] || s[0]), 'Do a mini exercise using ' + tl[0]],
          ['Complete a 1-hour independent practice', 'Create one small piece of work and save it', 'Ask a friend or community for feedback'],
          ['Polish your work into a mini project', 'Write a reflection: what worked and what felt hard', 'Choose your next step (advanced course or internship)']
        ];
      },
      jobTypes: { Magang: 'Internship', 'Penuh waktu': 'Full-time', Freelance: 'Freelance' },
      jobs: {
        j1: { title: 'UI/UX Design Intern', desc: 'Assist the product team in designing wireframes and app screen prototypes.', quals: ['3rd-semester university student or above', 'Have a simple portfolio', 'Able to collaborate in a team'], skills: ['Figma', 'Typography', 'Composition'] },
        j2: { title: 'Junior Graphic Designer', desc: 'Create visual materials for client campaigns and social media.', quals: ['Diploma/Bachelor\'s in design or equivalent', 'Portfolio of at least 5 works', 'Detail-oriented and punctual'], skills: ['Composition', 'Adobe Illustrator', 'Color theory'] },
        j3: { title: 'Web Developer Intern', desc: 'Help build internal web pages and fix minor bugs.', quals: ['Understand HTML, CSS, and basic JavaScript', 'Familiar with Git', 'Eager to learn'], skills: ['HTML & CSS', 'Basic JavaScript', 'Git'] },
        j4: { title: 'Junior Front-End Developer', desc: 'Develop responsive web interfaces alongside the design team.', quals: ['Personal web project or internship experience', 'Understand responsive design', 'Good communicator'], skills: ['Basic JavaScript', 'HTML & CSS', 'Programming logic'] },
        j5: { title: 'Business Analyst Intern', desc: 'Assist in documenting user needs and drafting requirement specs.', quals: ['Information Systems, Management, or related student', 'Detail-oriented and communicative'], skills: ['Needs analysis', 'Documentation', 'Prioritization'] },
        j6: { title: 'Freelance Content Writer', desc: 'Write articles and social media copy on weekly deadlines.', quals: ['Clean writing free of plagiarism', 'Able to fact-check'], skills: ['Writing', 'Social media', 'Message framing'] },
        j7: { title: 'Data Analyst Intern', desc: 'Clean datasets and prepare concise monthly summary reports.', quals: ['Proficient in spreadsheets', 'Basic statistics', 'Detail-oriented'], skills: ['Basic statistics', 'Spreadsheet', 'Data visualization'] },
        j8: { title: 'Junior Data Analyst', desc: 'Build dashboards and present findings to business teams.', quals: ['Bachelor\'s in Statistics, Informatics, or related field', 'Data project experience'], skills: ['Data visualization', 'Spreadsheet', 'Critical thinking'] },
        j9: { title: 'Health Education Volunteer', desc: 'Support community health outreach programs (no medical advice given).', quals: ['Willing to attend ethics training', 'Communicative'], skills: ['Observation', 'Empathy', 'Patient communication'] },
        j10: { title: 'Social Media Officer', desc: 'Manage content calendars and track company account analytics.', quals: ['Experience managing social accounts', 'Creative and organized'], skills: ['Social media', 'Writing', 'Message framing'] }
      },
      threads: {
        t1: { title: 'How to choose between VCD and Informatics?', body: 'I love drawing, yet I\'m also curious about programming. What factors should I weigh?', major: 'Visual Communication Design', industry: 'Technology', when: '2 days ago', answers: ['Try both field simulations first and compare which process feels more enjoyable.', 'Check the course curriculum on official university websites too.'] },
        t2: { title: 'What starter skills do I need for UI/UX?', body: 'I want to learn UI/UX from scratch. What should my priorities be?', major: 'Visual Communication Design', industry: 'Technology', when: '5 days ago', answers: ['Start with design fundamentals and one tool like Figma, then build 1 small project.'] },
        t3: { title: 'Tips for staying consistent for 30 days', body: 'I always quit in the second week. Any advice?', major: 'General', industry: 'Education', when: '1 week ago', answers: ['Break goals into 30-minute tasks.', 'Check off progress daily so momentum stays visible.'] },
        t4: { title: 'Prospects of Statistics for data enthusiasts', body: 'Is a Statistics major too theory-heavy?', major: 'Statistics / Data Science', industry: 'Technology', when: '1 week ago', answers: ['It mixes theory and practice. Try the Data Analysis simulation to get a feel for it.'] },
        t5: { title: 'Preparing for a first internship in semester 3', body: 'My CV is still blank. Where should I start?', major: 'General', industry: 'Education', when: '2 weeks ago', answers: ['List course projects and campus organizations.', 'Download the CV template on the Internships page and tailor it.'] },
        t6: { title: 'Difference between Nursing and Public Health?', body: 'Still unsure how to pick between these two majors.', major: 'Public Health / Nursing', industry: 'Health', when: '3 weeks ago', answers: ['Nursing focuses on direct individual care, while Public Health focuses on prevention at the population level.'] },
        t7: { title: 'How to write engaging, non-boring content', body: 'My writing feels stiff. Any exercises?', major: 'Communication Science', industry: 'Media', when: '3 weeks ago', answers: ['Write as if telling a story to one friend.', 'Read your draft aloud to catch stiff phrasing.'] }
      },
      majorsFilterMap: {
        'Desain Komunikasi Visual': 'Visual Communication Design',
        'Teknik Informatika': 'Informatics / Computer Science',
        'Sistem Informasi': 'Information Systems',
        'Ilmu Komunikasi': 'Communication Science',
        'Manajemen / Bisnis': 'Management / Business',
        'Statistika / Sains Data': 'Statistics / Data Science',
        'Psikologi': 'Psychology',
        'Kesehatan Masyarakat / Keperawatan': 'Public Health / Nursing',
        'Pendidikan': 'Education',
        'Umum': 'General'
      },
      industriesFilterMap: {
        Teknologi: 'Technology',
        Pendidikan: 'Education',
        Kesehatan: 'Health',
        Media: 'Media',
        Bisnis: 'Business',
        Lainnya: 'Others'
      },
      consultants: {
        c1: { role: 'Education Counselor', slots: ['Monday, 16:00', 'Wednesday, 19:00'] },
        c2: { role: 'UI/UX Designer', slots: ['Tuesday, 19:30', 'Saturday, 10:00'] },
        c3: { role: 'Web Developer', slots: ['Thursday, 20:00', 'Saturday, 13:00'] },
        c4: { role: 'Data Analyst', slots: ['Monday, 19:00', 'Friday, 16:00'] }
      },
      consultScripts: {
        c1: {
          topic: 'Choosing a university major',
          question: 'What makes you feel most uncertain when choosing a major?',
          branches: [
            ['Not sure which activities I enjoy yet', 'Start with small experiences. Try one project and note what makes you want to keep going.'],
            ['Two fields look equally interesting', 'Complete one project in each field. Compare which process you enjoy and which parts feel draining.'],
            ['Not sure what college classes cover', 'Pick one topic you want to learn, then match it against courses on official study program pages.']
          ]
        },
        c2: {
          topic: 'Building a design portfolio',
          question: 'Which part of your portfolio would you like to improve?',
          branches: [
            ['No work samples yet', 'Take the festival poster brief. Save your first draft and final revision together as one case study.'],
            ['Have designs, but process is missing', 'Pick one change you made. Show before/after versions and explain the reader problem you solved.'],
            ['Hard to judge visual hierarchy', 'View the poster at thumbnail size. Ask someone to read out the title, date, and venue in order.']
          ]
        },
        c3: {
          topic: 'Learning web development',
          question: 'What is your biggest hurdle when building a web page?',
          branches: [
            ['Unsure how to structure content', 'Start with name, short bio, and work samples. Set headings and paragraphs before styling colors.'],
            ['Layout breaks on mobile screens', 'Open the profile card in mobile preview. Check fixed widths and switch to flexible max-width.'],
            ['Links do not work properly', 'Test work and contact links one by one. Verify every href points to its promised section.']
          ]
        },
        c4: {
          topic: 'Reading data for decisions',
          question: 'Where do you need guidance?',
          branches: [
            ['Cleaning up tables', 'Inspect each canteen order row. Separate zero values from empty cells and check duplicate day names.'],
            ['Reading charts', 'Sort the order counts. Compare the top two days and check for any tied values.'],
            ['Making recommendations', 'Pick one day and cite supporting numbers. Test how many customers get served if portions change.']
          ]
        }
      },
      projects: {
        'desain-grafis': {
          title: 'Design a Creative Festival poster',
          product: 'Event poster',
          brief: 'The committee will put posters along campus hallways. Passers-by need to know the event name, when, and where it happens. Arrange the info so it reads at a glance.',
          questions: [
            ['The committee asks for title, date, venue, and tagline to all be the same big size. What do you show during revision?', ['One version with all bold text', 'Two layouts with different reading order', 'A title-only version'], 1, 'Compare both layouts from the same distance. Clear reading order helps readers find details after spotting the title.'],
            ['People remember the festival name but miss the location. Which change is best to test?', ['Group location near date and add breathing room around it', 'Add another tagline', 'Use a different font for every word'], 0, 'Date and location answer two practical questions. Grouping them helps readers plan their visit.']
          ]
        },
        'pengembangan-web': {
          title: 'Build a portfolio profile card',
          product: 'Profile page',
          brief: 'Naya wants to send her profile page to potential project collaborators. Help readers recognize her skills and find work samples. Test it on mobile too.',
          questions: [
            ['A screen reader user wants to jump straight to the owner\'s name. Which element do you choose?', ['A paragraph with large font size', 'A high-res image of the name', 'A main heading with the name as text'], 2, 'Headings provide navigable structure for screen readers. Visual font size can be styled separately in CSS.'],
            ['A 480px card gets clipped on a 375px phone screen. Which fix stays comfortable on desktop?', ['Set a max-width and let the card shrink', 'Force the page to 480px width', 'Shrink all text to 9px'], 0, 'Flexible width with max-width keeps text readable across both screen sizes.']
          ]
        },
        'analisis-data': {
          title: 'Plan campus canteen stock',
          product: 'Chart & stock recommendation',
          brief: 'The canteen manager is preparing stock for next week. Check daily order counts, compare the busiest day, then write a proposal backed by numbers.',
          questions: [
            ['One day\'s order count was not recorded. How should you treat it?', ['Fill in zero so the chart looks complete', 'Mark as missing data and check cashier logs', 'Copy the previous day\'s number'], 1, 'Zero means zero orders. Blank records mean something different and would skew averages if treated as zero.'],
            ['Orders peaked on a single day. What is the most sensible advice for next week?', ['Double stock every single day', 'Assume that day is always busy', 'Prepare a modest buffer and compare with other weeks'], 2, 'One week offers an early clue. Compare multiple weeks and check for special events before setting regular stock.']
          ]
        },
        'analisis-bisnis': {
          title: 'Prioritize one sprint',
          product: 'Team priority list',
          brief: 'The learning app team only has 10 points of capacity. Pick features delivering the biggest user impact, and explain one feature you intentionally defer.',
          questions: [
            ['A feature needs 5 points when only 3 capacity points remain. What do you propose?', ['Split into a useful smaller slice and re-estimate', 'Stuff all work in without changing the plan', 'Lower the point estimate so it fits'], 0, 'Reducing scope can still deliver value. The team must agree on the revised estimate together.'],
            ['What matters most when explaining a deferred feature?', ['How many people attended the meeting', 'The trade-off in benefits and reasoning behind the team\'s choice', 'Purely the order requests arrived'], 1, 'Explaining benefits and costs lets priorities be revisited cleanly when needs or capacity shift.']
          ]
        },
        'konten-komunikasi': {
          title: 'Invite volunteers to a sharing class',
          product: 'Campaign copy',
          brief: 'A campus community needs volunteers for Saturday\'s sharing class. Pick audience and channel, describe volunteer activities, and give one clear sign-up step.',
          questions: [
            ['Your post gets many likes, yet sign-ups stay low. What do you check first?', ['Number of colors on the poster', 'Posting times of other communities', 'Whether readers can find and open the sign-up form'], 2, 'Trace the journey from post to form. Confusing steps often block sign-ups.'],
            ['You want to compare two calls-to-action. How do you make the results clear?', ['Change channel, audience, and copy all at once', 'Change only the CTA line with comparable audience and channel', 'Pick the version with the longest title'], 1, 'Changing one variable makes its impact measurable. Compare sign-up rates relative to readers per version.']
          ]
        },
        'studi-kasus-kesehatan': {
          title: 'Assist a visitor at the service desk',
          product: 'Dialogue & follow-up',
          brief: 'A visitor is unsure which queue to join. Listen to their needs, explain the next step, and keep private conversations in an appropriate space.',
          questions: [
            ['The queue is crowded and the visitor wants to share something private. What do you offer?', ['Ask them to speak louder', 'Invite them to a quieter spot with their consent', 'Write their complaint on the queue board'], 1, 'Offer a space that protects privacy and let the visitor choose comfortably.'],
            ['After pointing out the destination counter, how do you make sure instructions are clear?', ['Ask if they would like it repeated or to be accompanied', 'Immediately call the next person in line', 'Repeat the instructions louder'], 0, 'A brief check-in gives visitors space to ask for the exact help they need.']
          ]
        }
      }
    },

    jv: {
      dataUpdated: '15 November 2026',
      dataSource: 'Ringkesan internal tim ArahKarya. Verifikasi menyang situs resmi kampus lan PDDikti sadurunge njupuk kaputusan.',
      dims: {
        DES: 'Kreatif & Desain',
        TEK: 'Teknologi & Logika',
        BIS: 'Bisnis & Strategi',
        KOM: 'Komunikasi & Konten',
        DAT: 'Data & Riset',
        SOS: 'Kasehatan & Sosial'
      },
      questions: [
        { text: 'Kagiyatan endi sing paling koksenengi ing wektu longgar?', opts: ['Ngrancang tampilan utawa gawe karya visual', 'Mbongkar cara kerjane aplikasi utawa piranti', 'Nulis, micara, utawa gawe konten', 'Mbantu utawa ngrawat wong liya'] },
        { text: 'Ing kerja klompok, peran apa sing biasane kokjupuk?', opts: ['Pencetus ide tampilan lan gaya', 'Panyusun rencana lan pambagi tugas', 'Pangumpul lan pamriksa data utawa fakta', 'Panengah sing ngrungokake kabeh pihak'] },
        { text: 'Jinis tugas sekolah utawa kuliah endi sing paling koksenengi?', opts: ['Soal logika utawa pemrograman', 'Presentasi utawa esai', 'Panaliten nganggo tabel lan grafik', 'Proyek simulasi usaha'] },
        { text: 'Kapan sampeyan rumangsa paling mongkog?', opts: ['Nalika karyaku katon endah lan orisinal', 'Nalika masalah teknis sing angel akhire rampung', 'Nalika wong liya kebantu dening aku', 'Nalika idene bener-bener mlaku lan ngasilake'] },
        { text: 'Konten apa sing paling kerep kokgoleki utawa koktonton?', opts: ['Desain, ilustrasi, lan video kreatif', 'Infografik lan analisis data', 'Artikel, podcast, lan crita', 'Tutorial teknologi lan pemrograman'] },
        { text: 'Nalika ngadhepi masalah, sampeyan condhong…', opts: ['Nggoleki data kanggo nemokake penyebabe', 'Gawe sawetara sketsa solusi', 'Takon kahanane wong-wong sing kena dampak', 'Ngitung biaya lan paedah saben pilihan'] },
        { text: 'Cara sinau endi sing paling nyaman kanggo sampeyan?', opts: ['Ndeleng tuladha visual banjur nyoba dhewe', 'Langsung ngutak-atik nganti kasil', 'Rembugan lan njlentrehake menyang wong liya', 'Maca ringkesan sing kebak angka lan fakta'] },
        { text: 'Lingkungan kerja kaya ngapa sing kokbayangake?', opts: ['Studio kreatif utawa agensi desain', 'Tim pangembang teknologi', 'Layanan kasehatan, sekolah, utawa lembaga sosial', 'Perusahaan utawa usaha rintisan dhewe'] },
        { text: 'Kagiyatan ekstrakurikuler sing paling narik kawigatenmu?', opts: ['Jurnalistik, MC, utawa debat', 'PMR utawa kagiyatan relawan', 'Robotika utawa komputer', 'Seni, fotografi, utawa multimedia'] },
        { text: 'Kaprigelan apa sing paling pengin kokkembangake?', opts: ['Kepemimpinan lan strategi', 'Mikir analitis lan kritis', 'Crita lan ngyakinake wong', 'Empati lan kepedulian'] },
        { text: 'Yen diwenehi proyek sak minggu, sampeyan milih…', opts: ['Gawe idhentitas visual kanggo sawijining komunitas', 'Gawe aplikasi utawa situs prasaja', 'Nyusun rencana bisnis cilik', 'Nindakake survei cilik banjur nganalisis'] },
        { text: 'Sampeyan pengin dikenal wong minangka…', opts: ['Panyampai pesen sing cetha lan narik kawigaten', 'Pitulung sing bisa diandelake', 'Kreator kanthi karya sing khas', 'Pamecah masalah ing bidang teknologi'] }
      ],
      majors: {
        dkv: { name: 'Desain Komunikasi Visual', skills: ['Desain visual', 'Tipografi', 'Ilustrasi', 'Branding'], careers: ['UI/UX Designer', 'Desainer Grafis', 'Art Director'] },
        ti: { name: 'Teknik Informatika', skills: ['Pemrograman', 'Algoritma', 'Basis data', 'Logika'], careers: ['Web Developer', 'Software Engineer', 'Quality Assurance'] },
        si: { name: 'Sistem Informasi', skills: ['Analisis sistem', 'Basis data', 'Proses bisnis', 'Manajemen proyek'], careers: ['Business Analyst', 'System Analyst', 'Product Owner'] },
        ikom: { name: 'Ilmu Komunikasi', skills: ['Panulisan', 'Public speaking', 'Media sosial', 'Produksi konten'], careers: ['Content Strategist', 'Humas', 'Jurnalis'] },
        mnj: { name: 'Manajemen / Bisnis', skills: ['Strategi', 'Kauangan dhasar', 'Pemasaran', 'Kepemimpinan'], careers: ['Business Development', 'Marketing Specialist', 'Wirausaha'] },
        sd: { name: 'Statistika / Sains Data', skills: ['Statistika', 'Analisis data', 'Pemrograman data', 'Visualisasi data'], careers: ['Data Analyst', 'Data Scientist', 'Panaliti'] },
        psi: { name: 'Psikologi', skills: ['Observasi', 'Empati', 'Riset perilaku', 'Konseling dhasar'], careers: ['Psikolog (jalur profesi)', 'HR Specialist', 'Panaliti perilaku'] },
        kes: { name: 'Kasehatan Masyarakat / Keperawatan', skills: ['Layanan pasien', 'Edukasi kasehatan', 'Kerja tim', 'Analisis kasus'], careers: ['Perawat', 'Tenaga Promosi Kasehatan', 'Epidemiolog'] },
        pend: { name: 'Pendhidhikan', skills: ['Rancangan pasinaon', 'Komunikasi', 'Evaluasi', 'Teknologi pasinaon'], careers: ['Guru', 'Instructional Designer', 'Pangembang Kurikulum'] }
      },
      levels: { Pemula: 'Pemula', Menengah: 'Menengah' },
      jenjang: { 'SMA/SMK': 'SMA/SMK', Mahasiswa: 'Mahasiswa', Umum: 'Umum' },
      fields: {
        'desain-grafis': {
          name: 'Desain Grafis',
          desc: 'Komposisi, tipografi, warna, lan hierarki visual kanggo nyampekake pesen lewat gambar.',
          skills: ['Komposisi', 'Tipografi', 'Teori warna'],
          tools: ['Figma', 'Canva', 'Adobe Illustrator'],
          course: ['Pambuka prinsip desain', 'Warna lan tipografi dhasar', 'Latihan gawe poster', 'Njaluk lan nganggo masukan']
        },
        'pengembangan-web': {
          name: 'Pangembangan Web',
          desc: 'Logika pemrograman, struktur kaca, lan dhasar HTML, CSS, sarta JavaScript.',
          skills: ['HTML & CSS', 'Logika pemrograman', 'JavaScript dhasar', 'Git'],
          tools: ['VS Code', 'Git & GitHub', 'Browser DevTools'],
          course: ['Struktur kaca HTML', 'Gaya nganggo CSS lan Bootstrap', 'Interaksi nganggo JavaScript', 'Nyimpen proyek ing GitHub']
        },
        'analisis-bisnis': {
          name: 'Analisis Bisnis',
          desc: 'Maca kabutuhan pangguna, nemtokake prioritas, lan nyambungake masalah karo solusi.',
          skills: ['Analisis kabutuhan', 'Prioritas', 'Dokumentasi'],
          tools: ['Spreadsheet', 'Diagram alur', 'Papan tugas'],
          course: ['Ngenali masalah bisnis', 'Nulis kabutuhan pangguna', 'Nemtokake prioritas fitur', 'Nyampekake rekomendasi']
        },
        'konten-komunikasi': {
          name: 'Konten & Komunikasi',
          desc: 'Nulis, crita, lan ngrancang pesen sing cetha kanggo media sosial utawa publikasi.',
          skills: ['Panulisan', 'Panyusunan pesen', 'Media sosial'],
          tools: ['Aplikasi cathetan', 'Editor video dhasar', 'Jadwal konten'],
          course: ['Ngenali target audiens', 'Nulis judhul lan pambuka', 'Ngrancang kalender konten', 'Ngukur respon']
        },
        'analisis-data': {
          name: 'Analisis Data',
          desc: 'Maca pola saka angka lan tabel, banjur nyajekake ing grafik sing gampang dimangerteni.',
          skills: ['Statistika dhasar', 'Spreadsheet', 'Visualisasi data', 'Mikir kritis'],
          tools: ['Spreadsheet', 'Python (dhasar)', 'Looker Studio'],
          course: ['Ngenal jinis data', 'Ngresiki data ing spreadsheet', 'Gawe grafik sing jujur', 'Nyampekake temuan']
        },
        'studi-kasus-kesehatan': {
          name: 'Studi Kasus Kasehatan',
          desc: 'Ngerteni peran tenaga kasehatan lan sosial lewat kasus prasaja, tanpa saran medis.',
          skills: ['Observasi', 'Empati', 'Komunikasi pasien'],
          tools: ['Cathetan kasus', 'Pedoman etika', 'Rembugan tim'],
          course: ['Peran tenaga kasehatan', 'Etika lan privasi', 'Maca kasus prasaja', 'Komunikasi sing empatik']
        }
      },
      careers: {
        'desain-grafis': {
          title: 'Desainer Grafis / UI-UX',
          stages: [
            { t: 'Pendhidhikan', items: ['SMA/SMK Multimedia utawa DKV', 'S1 DKV, Desain Produk, utawa Sistem Informasi'] },
            { t: 'Pangembangan kaprigelan', items: ['Prinsip desain lan tipografi', 'Portofolio 3-5 karya', 'Dhasar UX lan riset pangguna'] },
            { t: 'Karier awal', items: ['Magang desain', 'Junior Graphic Designer', 'Junior UI Designer'] },
            { t: 'Karier lanjut', items: ['Senior Designer', 'Product Designer', 'Art Director / UX Lead'] }
          ],
          majors: [['Desain Komunikasi Visual', 'Tinggi'], ['Sistem Informasi', 'Sedang'], ['Teknik Informatika', 'Sedang']],
          activities: ['Gawe poster, logo, lan materi promosi', 'Ngrancang wireframe lan prototipe aplikasi', 'Nampa lan ngrevisi masukan saka klien']
        },
        'pengembangan-web': {
          title: 'Web Developer',
          stages: [
            { t: 'Pendhidhikan', items: ['SMK RPL/TKJ utawa SMA', 'S1 Teknik Informatika, Sistem Informasi, utawa PTIK'] },
            { t: 'Pangembangan kaprigelan', items: ['HTML, CSS, JavaScript', 'Git lan GitHub', 'Proyek web pribadi'] },
            { t: 'Karier awal', items: ['Magang developer', 'Junior Front-End Developer', 'Junior Web Developer'] },
            { t: 'Karier lanjut', items: ['Full-Stack Developer', 'Tech Lead', 'Software Architect'] }
          ],
          majors: [['Teknik Informatika', 'Tinggi'], ['Sistem Informasi', 'Tinggi'], ['Pendhidhikan Teknologi Informasi', 'Sedang']],
          activities: ['Nulis lan ngrapekake kode', 'Nguji lan ndandani bug', 'Kolaborasi karo desainer lan tim produk']
        },
        'analisis-bisnis': {
          title: 'Business Analyst',
          stages: [
            { t: 'Pendhidhikan', items: ['SMA IPS/IPA utawa SMK Bisnis', 'S1 Sistem Informasi, Manajemen, utawa Teknik Industri'] },
            { t: 'Pangembangan kaprigelan', items: ['Analisis kabutuhan', 'Pamodelan proses', 'Presentasi rekomendasi'] },
            { t: 'Karier awal', items: ['Magang analis', 'Junior Business Analyst', 'Associate Product'] },
            { t: 'Karier lanjut', items: ['Senior Analyst', 'Product Manager', 'Konsultan Manajemen'] }
          ],
          majors: [['Sistem Informasi', 'Tinggi'], ['Manajemen / Bisnis', 'Tinggi'], ['Teknik Industri', 'Sedang']],
          activities: ['Wawancara pangguna lan pemangku kepentingan', 'Nulis kabutuhan lan nemtokake prioritas', 'Nyajekake rekomendasi menyang tim']
        },
        'konten-komunikasi': {
          title: 'Content & Communication Specialist',
          stages: [
            { t: 'Pendhidhikan', items: ['SMA utawa SMK Multimedia', 'S1 Ilmu Komunikasi, Sastra, utawa Pendhidhikan'] },
            { t: 'Pangembangan kaprigelan', items: ['Panulisan lan panyuntingan', 'Media sosial lan analitik', 'Produksi foto utawa video dhasar'] },
            { t: 'Karier awal', items: ['Magang konten', 'Content Writer', 'Social Media Officer'] },
            { t: 'Karier lanjut', items: ['Content Strategist', 'Communication Manager', 'Editor'] }
          ],
          majors: [['Ilmu Komunikasi', 'Tinggi'], ['Pendhidhikan', 'Sedang'], ['Desain Komunikasi Visual', 'Sedang']],
          activities: ['Nulis artikel lan naskah', 'Ngrancang kalender konten', 'Maca respon audiens lan ndandani pesen']
        },
        'analisis-data': {
          title: 'Data Analyst',
          stages: [
            { t: 'Pendhidhikan', items: ['SMA IPA utawa SMK', 'S1 Statistika, Sains Data, utawa Informatika'] },
            { t: 'Pangembangan kaprigelan', items: ['Statistika dhasar', 'Spreadsheet lan SQL', 'Visualisasi data'] },
            { t: 'Karier awal', items: ['Magang data', 'Junior Data Analyst', 'Business Intelligence Associate'] },
            { t: 'Karier lanjut', items: ['Senior Data Analyst', 'Data Scientist', 'Analytics Manager'] }
          ],
          majors: [['Statistika / Sains Data', 'Tinggi'], ['Teknik Informatika', 'Sedang'], ['Sistem Informasi', 'Sedang']],
          activities: ['Ngresiki lan ngolah data', 'Gawe dasbor lan laporan', 'Njlentrehake temuan menyang tim non-teknis']
        },
        'studi-kasus-kesehatan': {
          title: 'Tenaga Kasehatan & Sosial',
          stages: [
            { t: 'Pendhidhikan', items: ['SMA IPA utawa SMK Kasehatan', 'D3/S1 Keperawatan, Kasehatan Masyarakat, utawa Psikologi'] },
            { t: 'Pangembangan kaprigelan', items: ['Komunikasi empatik', 'Etika lan privasi', 'Praktik lapangan terbimbing'] },
            { t: 'Karier awal', items: ['Relawan utawa magang klinik', 'Perawat pelaksana', 'Tenaga promosi kasehatan'] },
            { t: 'Karier lanjut', items: ['Spesialisasi / profesi', 'Koordinator program', 'Panaliti utawa pendhidhik'] }
          ],
          majors: [['Kasehatan Masyarakat / Keperawatan', 'Tinggi'], ['Psikologi', 'Sedang'], ['Pendhidhikan', 'Rendah']],
          activities: ['Ndampingi lan ngedukasi pasien utawa masyarakat', 'Nyathet lan nganalisis kasus', 'Nyambut gawe ing tim lintas profesi']
        }
      },
      planWeeks: [
        { week: 1, title: 'Tetepungan', target: 'Ngerteni gambaran bidang lan apa sampeyan kepincut.' },
        { week: 2, title: 'Dhasar kaprigelan', target: 'Nyinaoni kaprigelan inti kanthi urut.' },
        { week: 3, title: 'Praktik', target: 'Nyoba langsung lan njaluk masukan.' },
        { week: 4, title: 'Evaluasi lan proyek cilik', target: 'Ngringkes asil lan nemtokake langkah sabanjure.' }
      ],
      planTemplate: function (fieldObj, locField) {
        const s = locField.skills;
        const tl = locField.tools;
        return [
          ['Waca gambaran pagawean ing bidang ' + locField.name, 'Tulisen telung bab sing narik kawigaten lan telung bab sing gawe ragu', 'Melua simulasi tugas bidang ' + locField.name],
          ['Sinaoni kaprigelan: ' + s[0], 'Sinaoni kaprigelan: ' + (s[1] || s[0]), 'Latihan cilik nganggo ' + tl[0]],
          ['Garapen siji latihan mandiri suwene 1 jam', 'Gawe siji karya utawa asil cilik banjur simpen', 'Njaluk masukan saka kanca utawa komunitas'],
          ['Rapekake asil dadi proyek cilik', 'Tulis refleksi: apa sing kasil lan apa sing angel', 'Temtokake langkah sabanjure (course lanjut utawa magang)']
        ];
      },
      jobTypes: { Magang: 'Magang', 'Penuh waktu': 'Kebak wektu', Freelance: 'Freelance' },
      jobs: {
        j1: { title: 'UI/UX Design Intern', desc: 'Mbantu tim produk ngrancang wireframe lan prototipe layar aplikasi.', quals: ['Mahasiswa semester 3 mendhuwur', 'Duwe portofolio prasaja', 'Bisa nyambut gawe ing tim'], skills: ['Figma', 'Tipografi', 'Komposisi'] },
        j2: { title: 'Graphic Designer Junior', desc: 'Gawe materi visual kanggo kampanye lan media sosial klien.', quals: ['D3/S1 desain utawa sadrajat', 'Portofolio minimal 5 karya', 'Tliti lan tepat wektu'], skills: ['Komposisi', 'Adobe Illustrator', 'Teori warna'] },
        j3: { title: 'Web Developer Intern', desc: 'Mbantu mbangun kaca web internal lan ndandani bug entheng.', quals: ['Ngerteni HTML, CSS, lan JavaScript dhasar', 'Kulino nganggo Git', 'Gelem sinau'], skills: ['HTML & CSS', 'JavaScript dhasar', 'Git'] },
        j4: { title: 'Junior Front-End Developer', desc: 'Ngembangake antarmuka web responsif bareng tim desain.', quals: ['Pengalaman proyek web pribadi utawa magang', 'Ngerteni desain responsif', 'Komunikatif'], skills: ['JavaScript dhasar', 'HTML & CSS', 'Logika pemrograman'] },
        j5: { title: 'Business Analyst Intern', desc: 'Mbantu nyathet kabutuhan pangguna lan nyusun dhokumen syarat.', quals: ['Mahasiswa Sistem Informasi, Manajemen, utawa magepokan', 'Tliti lan komunikatif'], skills: ['Analisis kabutuhan', 'Dokumentasi', 'Prioritas'] },
        j6: { title: 'Content Writer Freelance', desc: 'Nulis artikel lan naskah media sosial kanthi tenggat mingguan.', quals: ['Tulisan rapi lan bebas plagiarisme', 'Bisa mriksa fakta'], skills: ['Panulisan', 'Media sosial', 'Panyusunan pesen'] },
        j7: { title: 'Data Analyst Intern', desc: 'Ngresiki data lan nyiapake laporan ringkes saben wulan.', quals: ['Nguwasani spreadsheet', 'Dhasar statistika', 'Tliti'], skills: ['Statistika dhasar', 'Spreadsheet', 'Visualisasi data'] },
        j8: { title: 'Junior Data Analyst', desc: 'Gawe dasbor lan njlentrehake temuan menyang tim bisnis.', quals: ['S1 Statistika, Informatika, utawa magepokan', 'Pengalaman proyek data'], skills: ['Visualisasi data', 'Spreadsheet', 'Mikir kritis'] },
        j9: { title: 'Relawan Edukasi Kasehatan', desc: 'Ndampingi kagiyatan penyuluhan kasehatan masyarakat (ora menehi saran medis).', quals: ['Gelem melu pelatihan etika', 'Komunikatif'], skills: ['Observasi', 'Empati', 'Komunikasi pasien'] },
        j10: { title: 'Social Media Officer', desc: 'Ngatur kalender konten lan maca analitik akun perusahaan.', quals: ['Pengalaman ngatur akun', 'Kreatif lan rapi'], skills: ['Media sosial', 'Panulisan', 'Panyusunan pesen'] }
      },
      threads: {
        t1: { title: 'Kepriye carane milih antarane DKV lan Informatika?', body: 'Aku seneng nggambar nanging uga penasaran karo pemrograman. Apa sing bisa dadi pertimbangan?', major: 'Desain Komunikasi Visual', industry: 'Teknologi', when: '2 dina kepungkur', answers: ['Coba melu simulasi rong bidang iku dhisik banjur bandhingake endi sing luwih nyenengake.', 'Gatekna uga mata kuliahe, deleng kurikulum ing situs resmi kampus.'] },
        t2: { title: 'Apa wae kaprigelan awal kanggo UI/UX?', body: 'Arep miwiti sinau UI/UX saka nol. Prioritase apa?', major: 'Desain Komunikasi Visual', industry: 'Teknologi', when: '5 dina kepungkur', answers: ['Wiwiti saka prinsip desain lan siji piranti kaya Figma, banjur gawe 1 proyek cilik.'] },
        t3: { title: 'Tips konsisten sinau 30 dina', body: 'Tansah mandheg ing minggu kapindho. Ana saran?', major: 'Umum', industry: 'Pendhidhikan', when: '1 minggu kepungkur', answers: ['Pecah target dadi tugas 30 menit.', 'Centhang progres saben dina supaya katon.'] },
        t4: { title: 'Prospek jurusan Statistika kanggo sing seneng data', body: 'Apa statistika kakehan teori?', major: 'Statistika / Sains Data', industry: 'Teknologi', when: '1 minggu kepungkur', answers: ['Ana teori lan praktik. Coba simulasi Analisis Data kanggo ngrasakake.'] },
        t5: { title: 'Persiapan magang kapisan kanggo mahasiswa semester 3', body: 'CV isih kosong. Miwiti saka endi?', major: 'Umum', industry: 'Pendhidhikan', when: '2 minggu kepungkur', answers: ['Tulisen proyek kuliah lan organisasi.', 'Undhuh templat CV ing kaca Magang banjur sesuaikna.'] },
        t6: { title: 'Apa bedane Keperawatan lan Kasehatan Masyarakat?', body: 'Bingung milih antarane rong jurusan iki.', major: 'Kasehatan Masyarakat / Keperawatan', industry: 'Kasehatan', when: '3 minggu kepungkur', answers: ['Keperawatan fokus ing perawatan individu, kasehatan masyarakat ing pencegahan tingkat populasi.'] },
        t7: { title: 'Cara nulis konten sing ora mboseni', body: 'Tulisanku krasa kaku. Ana latihan?', major: 'Ilmu Komunikasi', industry: 'Media', when: '3 minggu kepungkur', answers: ['Tulisen kaya lagi crita menyang siji wong.', 'Waca maneh kanthi swara banter.'] }
      },
      majorsFilterMap: {
        'Desain Komunikasi Visual': 'Desain Komunikasi Visual',
        'Teknik Informatika': 'Teknik Informatika',
        'Sistem Informasi': 'Sistem Informasi',
        'Ilmu Komunikasi': 'Ilmu Komunikasi',
        'Manajemen / Bisnis': 'Manajemen / Bisnis',
        'Statistika / Sains Data': 'Statistika / Sains Data',
        'Psikologi': 'Psikologi',
        'Kesehatan Masyarakat / Keperawatan': 'Kasehatan Masyarakat / Keperawatan',
        'Pendidikan': 'Pendhidhikan',
        'Umum': 'Umum'
      },
      industriesFilterMap: {
        Teknologi: 'Teknologi',
        Pendidikan: 'Pendhidhikan',
        Kesehatan: 'Kasehatan',
        Media: 'Media',
        Bisnis: 'Bisnis',
        Lainnya: 'Liyane'
      },
      consultants: {
        c1: { role: 'Konselor pendhidhikan', slots: ['Senen, 16.00', 'Rebo, 19.00'] },
        c2: { role: 'UI/UX Designer', slots: ['Selasa, 19.30', 'Setu, 10.00'] },
        c3: { role: 'Web Developer', slots: ['Kemis, 20.00', 'Setu, 13.00'] },
        c4: { role: 'Data Analyst', slots: ['Senen, 19.00', 'Jemuwah, 16.00'] }
      },
      consultScripts: {
        c1: {
          topic: 'Nemtokake arah kuliah',
          question: 'Apa sing paling gawe sampeyan ragu nalika milih jurusan?',
          branches: [
            ['Durung ngerti kagiyatan sing daksenengi', 'Wiwiti saka pengalaman cilik. Coba siji proyek lan cathet bagean sing gawe sampeyan pengin terus nyoba.'],
            ['Rong bidang krasa padha narik kawigaten', 'Garapen siji proyek ing saben bidang. Bandhingake proses sing koksenengi lan bagean sing krasa abot.'],
            ['Durung paham isi perkuliahan', 'Pilih siji topik sing pengin koksinau, banjur cocogake karo mata kuliah ing laman resmi program studi.']
          ]
        },
        c2: {
          topic: 'Nyusun portofolio desain',
          question: 'Bagean endi sing pengin kokdandani ing portofoliomu?',
          branches: [
            ['Durung duwe tuladha karya', 'Jupuken brief poster festival. Simpen draf kapisan lan versi pungkasan minangka siji studi kasus.'],
            ['Karya ana, prosese durung katon', 'Pilih siji owah-owahan sing kokgawe. Tuduhna rong versi lan jlentrehna masalah pamaca sing kokrampungake.'],
            ['Angel mbiji hierarki visual', 'Deleng poster saka ukuran cilik. Jaluken wong liya nyebutake judhul, wektu, lan papan miturut urutan sing kawaca.']
          ]
        },
        c3: {
          topic: 'Sinau pangembangan web',
          question: 'Apa alangan paling gedhe nalika gawe kaca web?',
          branches: [
            ['Bingung nyusun isi', 'Wiwiti kanthi jeneng, katrangan cekak, lan tuladha karya. Susun judhul lan paragraf sadurunge ngatur warna.'],
            ['Tampilan ing HP kepotong', 'Bukak kartu profil ing pratinjau HP. Priksa jembar tetep lan coba wates jembar sing bisa nyusut.'],
            ['Tautan durung mlaku', 'Klik tautan karya lan kontak siji-siji. Priksa apa saben alamat tumuju menyang bagean sing dijanjekake.']
          ]
        },
        c4: {
          topic: 'Maca data kanggo kaputusan',
          question: 'Ing bagean endi sampeyan butuh arahan?',
          branches: [
            ['Ngrapekake tabel', 'Priksa saben baris pesenan kantin. Bedakna angka nol saka sel kosong lan goleki jeneng dina sing kacathet kaping pindho.'],
            ['Maca grafik', 'Urutake cacahing pesenan. Bandhingake rong dina paling dhuwur lan priksa apa ana nilai sing padha.'],
            ['Menehi rekomendasi', 'Pilih siji dina lan sebutna angka sing nyengkuyung. Uji pira pelanggan sing kaladeni yen sampeyan ngowahi cacahing porsi.']
          ]
        }
      },
      projects: {
        'desain-grafis': {
          title: 'Gawe poster Festival Kreatif',
          product: 'Poster acara',
          brief: 'Panitia bakal masang poster ing lorong kampus. Wong sing liwat kudu ngerti jeneng acara, kapan, lan ing ngendi acarane. Susun informasine supaya gampang kawaca saklebatan.',
          questions: [
            ['Panitia njaluk judhul, tanggal, papan, lan tagline padha-padha gedhene. Apa sing koktuduhake nalika revisi?', ['Siji versi kanthi kabeh teks kandel', 'Rong susunan kanthi urutan waca sing beda', 'Versi sing mung isi judhul'], 1, 'Bandhingake loro-lorone saka jarak sing padha. Urutan waca sing cetha mbantu pamaca nemokake rincian sawise maca judhul.'],
            ['Wong eling jeneng festival nanging kelewat papane. Owah-owahan endi sing paling pas diuji?', ['Cedhakake papan karo tanggal lan wenehi ruang ing saubenge', 'Tambahna siji tagline maneh', 'Gunakake jinis aksara beda kanggo saben tembung'], 0, 'Tanggal lan papan mangsuli rong pitakonan praktis. Nglompokake loro-lorone nggampangake pamaca ngrancang tekane.']
          ]
        },
        'pengembangan-web': {
          title: 'Bangun kartu profil portofolio',
          product: 'Kaca profil',
          brief: 'Naya pengin ngirim kaca profil menyang calon kanca proyek. Bantu pamaca ngenali kaprigelane lan nemokake tuladha karya. Uji uga ing layar HP.',
          questions: [
            ['Pamaca layar pengin langsung nemokake jeneng pemilik profil. Elemen endi sing kokpilih?', ['Paragraf kanthi ukuran aksara gedhe', 'Gambar jeneng resolusi dhuwur', 'Heading utama kanthi jeneng minangka teks'], 2, 'Heading menehi struktur sing bisa dinavigasi pamaca layar. Ukuran aksara bisa diatur kapisah lewat CSS.'],
            ['Kartu jembar 480 piksel kepotong ing layar 375 piksel. Dandanan endi sing tetep nyaman ing desktop?', ['Watesi jembar maksimum lan ben kartu nyusut', 'Paksa kaca nganggo jembar 480 piksel', 'Cilikake kabeh teks dadi 9 piksel'], 0, 'Jembar fleksibel lan wates maksimum njaga teks tetep kawaca ing rong ukuran layar.']
          ]
        },
        'analisis-data': {
          title: 'Temtokake stok kantin kampus',
          product: 'Grafik lan rekomendasi stok',
          brief: 'Pangurus kantin pengin nyiapake stok kanggo minggu ngarep. Priksa cacahing pesenan saben dina, bandhingake dina paling rame, banjur tulis usulan sing nyebut bukti angkane.',
          questions: [
            ['Cacahing pesenan ing siji dina durung kacathet. Kepriye anggonmu nangani?', ['Isi nol supaya grafik jangkep', 'Tandai minangka data durung kasedhiya lan priksa cathetan kasir', 'Isi nganggo angka dina sadurunge'], 1, 'Nol tegese pancen ora ana pesenan. Cathetan kosong nduweni teges beda lan bisa ngowahi rata-rata yen dianggep nol.'],
            ['Pesenan muncak ing siji dina. Apa saran sing paling mlebu akal kanggo minggu ngarep?', ['Tikepake stok saben dina', 'Nyimpulake dina iku mesthi rame', 'Siapake tambahan winates lan bandhingake karo minggu liyane'], 2, 'Sak minggu menehi pituduh awal. Bandhingake sawetara minggu lan priksa apa ana acara mirunggan sadurunge netepake stok rutin.']
          ]
        },
        'analisis-bisnis': {
          title: 'Susun prioritas siji sprint',
          product: 'Dhaptar prioritas tim',
          brief: 'Tim aplikasi sinau mung duwe kapasitas 10 poin. Pilih fitur sing menehi dampak paling gedhe kanggo pangguna. Jlentrehna siji fitur sing sengaja koktundha.',
          questions: [
            ['Sawijining fitur butuh 5 poin nalika sisa kapasitas mung 3. Apa sing koktawakake?', ['Pecah dadi bagean sing tetep migunani lan etung maneh', 'Lebokna kabeh pagawean tanpa ngowahi rencana', 'Udunake angkane supaya cukup'], 0, 'Nyilikake cakupan bisa ngasilake bagean sing migunani. Tim tetep kudu nyepakati maneh etungane.'],
            ['Apa sing paling dibutuhake nalika njlentrehake fitur sing ditundha?', ['Cacahing wong sing teka rapat', 'Paedah sing dikorbanake lan alesan pilihan tim', 'Urutan panjaluk mlebu wae'], 1, 'Njlentrehake paedah lan biaya gawe prioritas bisa ditinjau maneh nalika kabutuhan utawa kapasitas owah.']
          ]
        },
        'konten-komunikasi': {
          title: 'Ajak relawan melu kelas berbagi',
          product: 'Naskah kampanye',
          brief: 'Komunitas kampus golek relawan kanggo kelas berbagi dina Setu. Temtokake audiens lan kanal, critakna kagiyatan relawan, banjur wenehi siji langkah pandhaftaran sing cetha.',
          questions: [
            ['Unggahan akeh sing seneng, nanging pandhaftar isih sithik. Apa sing kokpriksa dhisik?', ['Cacahing warna ing poster', 'Jam unggahan komunitas liya', 'Apa pamaca nemokake lan bisa mbukak formulir'], 2, 'Telusuri lelungan saka unggahan nganti formulir. Langkah sing mbingungake bisa ngalangi pandhaftaran.'],
            ['Sampeyan pengin mbandhingake rong ajakan ndaftar. Kepriye gawe asile gampang diwaca?', ['Owahana kanal, audiens, lan teks bebarengan', 'Owahana ukara ajakan kanthi audiens lan kanal sing sebanding', 'Pilih versi kanthi judhul paling dawa'], 1, 'Ngowahi siji unsur nggampangake tim maca pangaribawane. Bandhingake cacahing pandhaftar karo cacahing pamaca saben versi.']
          ]
        },
        'studi-kasus-kesehatan': {
          title: 'Dampingi pengunjung ing meja layanan',
          product: 'Pacelathon lan tindak lanjut',
          brief: 'Sawijining pengunjung durung ngerti kudu antre ing endi. Rungokna kabutuhane, jlentrehna langkah sabanjure, lan jaga pacelathon pribadi tetep ing papan sing pas.',
          questions: [
            ['Antrean rame lan pengunjung pengin nyampekake bab pribadi. Apa sing koktawakake?', ['Jaluk micara luwih banter', 'Ajak menyang papan sing luwih privat kanthi idine', 'Tulis keluhane ing papan antrean'], 1, 'Tawakna papan sing njaga privasi lan wenehi pengunjung kalodhangan milih.'],
            ['Sawise nuduhake loket tujuwan, kepriye caramu mesthekake pituduhmu cukup cetha?', ['Takon apa dheweke pengin pituduhe dibaleni utawa dikancani', 'Langsung undang antrean sabanjure', 'Baleni katrangan luwih banter'], 0, 'Pitakonan cekak menehi ruang kanggo pengunjung njaluk bantuan miturut kabutuhane.']
          ]
        }
      }
    }
  };

  function block() {
    return CONTENT[i18n.getLang()] || null;
  }

  i18n.dataUpdated = () => block()?.dataUpdated || AK.DATA_UPDATED;
  i18n.dataSource = () => block()?.dataSource || AK.DATA_SOURCE;
  i18n.dimLabel = (d) => block()?.dims?.[d] || AK.DIMS[d]?.label || d;
  i18n.levelLabel = (lvl) => block()?.levels?.[lvl] || lvl;
  i18n.jenjangLabel = (j) => block()?.jenjang?.[j] || j;
  i18n.jobTypeLabel = (t) => block()?.jobTypes?.[t] || t;
  i18n.relLabel = (rel) => i18n.t('career.rel.' + rel);

  i18n.question = function (idx) {
    const orig = AK.QUESTIONS[idx];
    const loc = block()?.questions?.[idx];
    if (!loc) return orig;
    return {
      text: loc.text,
      options: orig.options.map((o, k) => ({ text: loc.opts[k] || o.text, dim: o.dim }))
    };
  };

  i18n.major = function (m) {
    if (!m) return null;
    const loc = block()?.majors?.[m.id];
    if (!loc) return m;
    return Object.assign({}, m, loc);
  };

  i18n.field = function (f) {
    if (!f) return null;
    const loc = block()?.fields?.[f.id];
    if (!loc) return f;
    return Object.assign({}, f, loc);
  };

  i18n.career = function (fieldId) {
    const orig = AK.CAREERS[fieldId];
    const loc = block()?.careers?.[fieldId];
    return loc || orig;
  };

  i18n.planWeeks = function () {
    return block()?.planWeeks || AK.PLAN_WEEKS;
  };

  i18n.planTasks = function (f) {
    const b = block();
    if (b && b.planTemplate) {
      return b.planTemplate(f, i18n.field(f));
    }
    return AK.planTemplate(f);
  };

  i18n.job = function (j) {
    const loc = block()?.jobs?.[j.id];
    if (!loc) return j;
    return Object.assign({}, j, loc);
  };

  i18n.thread = function (t) {
    const loc = block()?.threads?.[t.id];
    if (!loc) return t;
    return Object.assign({}, t, loc);
  };

  i18n.filterMajorLabel = (m) => block()?.majorsFilterMap?.[m] || m;
  i18n.filterIndLabel = (ind) => block()?.industriesFilterMap?.[ind] || ind;

  i18n.consultant = function (c) {
    const loc = block()?.consultants?.[c.id];
    if (!loc) return c;
    return Object.assign({}, c, loc);
  };

  i18n.consultScript = function (cid, fallbackScripts) {
    const loc = block()?.consultScripts?.[cid];
    if (!loc) return fallbackScripts[cid];
    return Object.assign({}, fallbackScripts[cid], loc);
  };

  i18n.project = function (fieldId) {
    const orig = AK.projects[fieldId];
    const loc = block()?.projects?.[fieldId];
    if (!orig) return null;
    if (!loc) return orig;
    return Object.assign({}, orig, loc);
  };
})();
