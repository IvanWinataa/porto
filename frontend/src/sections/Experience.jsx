import GlassCard from '../components/GlassCard';
import Icon from '../components/Icon';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';
import { useLanguage } from '../context/useLanguage';
import { experiences, getEmploymentTypeLabel, getLocationLabel, getPeriodLabel } from '../data/experience';

export default function Experience() {
  const { t, language } = useLanguage();

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden bg-grid-pattern">
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeading
          eyebrow={t('03. Career Track', '03. Perjalanan Karier')}
          title={t('Experience & Journey', 'Pengalaman & Perjalanan')}
          description={t('Track record of engineering high-impact digital solutions.', 'Rekam jejak membangun solusi digital dengan dampak tinggi.')}
        />

        {/* Timeline Container */}
        <div className="experience-timeline relative ml-3 space-y-8 pl-5 sm:ml-4 sm:space-y-12 sm:pl-6 md:ml-36 md:pl-10">
          {experiences.map((exp, index) => {
            const isCurrentRole = exp.period.toUpperCase().includes('PRESENT');

            return (
            <ScrollReveal key={exp.id} delay={Math.min(index * 100, 300)} className="relative group">
              
              {/* Glowing Node Marker */}
              <div
                aria-hidden="true"
                className={`experience-timeline-node absolute -left-[26px] sm:-left-[31px] md:-left-[47px] top-2 w-4 h-4 rounded-full bg-blue-500 border-4 border-[#030712] shadow-[0_0_15px_rgba(59,130,246,0.9)] group-hover:scale-125 group-hover:bg-teal-400 group-hover:shadow-[0_0_20px_rgba(20,184,166,0.9)] transition-all duration-300 ${
                  isCurrentRole ? 'is-current' : ''
                }`}
              />

              {/* Period badge floating left on Desktop */}
              <div className={`hidden md:block absolute -left-48 top-1.5 font-mono text-xs px-3 py-1 rounded-full text-center w-36 border ${
                isCurrentRole
                  ? 'border-teal-300/40 bg-teal-400/15 text-teal-200 shadow-[0_0_18px_rgba(20,184,166,0.12)]'
                  : 'text-teal-300 bg-teal-500/10 border-teal-500/20 shadow-sm'
              }`}>
                {isCurrentRole && <span aria-hidden="true" className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-teal-300 align-middle shadow-[0_0_8px_rgba(45,212,191,0.85)]" />}
                {getPeriodLabel(exp.period, language)}
              </div>

              {/* Experience Card */}
              <GlassCard className="hover:border-blue-500/40 transition-all duration-300">
                
                {/* Mobile Period badge */}
                <div className={`md:hidden inline-block mb-3 font-mono text-xs px-3 py-1 rounded-full border ${
                  isCurrentRole
                    ? 'border-teal-300/40 bg-teal-400/15 text-teal-200 shadow-[0_0_18px_rgba(20,184,166,0.12)]'
                    : 'text-teal-300 bg-teal-500/10 border-teal-500/20'
                }`}>
                  {isCurrentRole && <span aria-hidden="true" className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-teal-300 align-middle shadow-[0_0_8px_rgba(45,212,191,0.85)]" />}
                  {getPeriodLabel(exp.period, language)}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                    {exp.role}
                  </h3>
                  <span className="min-w-0 max-w-full break-words rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs leading-relaxed text-slate-400">
                    <Icon name="mapPin" className="mr-1 inline-block h-3.5 w-3.5 align-[-2px] text-teal-400" /> {getLocationLabel(exp.location, language)} <span aria-hidden="true">•</span> {getEmploymentTypeLabel(exp.type, language)}
                  </span>
                </div>

                <h4 className="font-mono text-sm text-blue-400 mb-4 font-medium">
                  @ {exp.company}
                </h4>

                <p className="mb-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t(exp.description, exp.descriptionId)}
                </p>

                {/* Key Achievements Bullet list */}
                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="space-y-2 mb-6 pt-2">
                    {exp.achievements.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="text-emerald-400 mt-0.5 select-none">✓</span>
                        <span>{t(item, exp.achievementsId[idx])}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {exp.skills.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="font-mono text-[11px] text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md group-hover:border-blue-500/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}

