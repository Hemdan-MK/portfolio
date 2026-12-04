import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, TECH_STACK } from '../data/portfolio';

export function downloadResumeText() {
  const lines: string[] = [
    PROFILE.name.toUpperCase(),
    `${PROFILE.role} | ${PROFILE.headlineStack}`,
    `${PROFILE.location} | ${PROFILE.phone} | ${PROFILE.email}`,
    `GitHub: ${PROFILE.githubPlaceholder} | LinkedIn: ${PROFILE.linkedinPlaceholder}`,
    '',
    'PROFESSIONAL SUMMARY',
    '--------------------',
    PROFILE.summary,
    '',
    'TECHNICAL SKILLS',
    '----------------',
    ...TECH_STACK.map((cat) => `${cat.title}: ${cat.items.join(', ')}`),
    '',
    'PROFESSIONAL EXPERIENCE',
    '-----------------------',
    ...EXPERIENCE.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.period})`,
      `${exp.subtitle}, ${exp.location}`,
      ...exp.highlights.map((h) => `  • ${h.label}: ${h.detail}`),
      '',
    ]),
    'PROJECTS',
    '--------',
    ...PROJECTS.flatMap((proj) => [
      `${proj.title} — ${proj.subtitle}`,
      `Stack: ${proj.stack.join(', ')}`,
      ...proj.highlights.map((h) => `  • ${h}`),
      '',
    ]),
    'EDUCATION AND TRAINING',
    '----------------------',
    ...EDUCATION.flatMap((edu) => [
      `${edu.degree} (${edu.period})`,
      `${edu.institution}, ${edu.location}`,
      ...(edu.note ? [`  • ${edu.note}`] : []),
      '',
    ]),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Hemdan_MK_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
