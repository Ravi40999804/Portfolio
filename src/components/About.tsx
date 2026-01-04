import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="bg-section-bg">
      <div className="container-custom section-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            I am a student and a passionate frontend development learner with a strong interest in technology. I believe in learning by doing and enjoy building things while improving my skills. I am a thinker who likes solving problems with logic and creativity. My goal is to become a skilled and successful professional in the tech field.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-text-primary">
                My Journey
              </h3>
              <p className="text-text-muted leading-relaxed">
                My journey into technology started with curiosity and interest in how things work. As a school student, I began learning programming and gradually explored frontend development, where I found my real interest.

              </p>
              <p className="text-text-muted leading-relaxed">
                Instead of only studying theory, I focused on learning by doing — building small projects, practicing logic, and improving step by step. This process helped me develop a strong thinking mindset and problem-solving skills.
                Every day, I aim to learn something new, improve my skills, and move one step closer to becoming a skilled and successful professional in the tech field.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-text-primary mb-6">
              Education
            </h3>

            <Card className="card-hover shadow-[var(--shadow-card)]">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-text-primary mb-2">
                      Gandhi smarak high school, bhore
                    </h4>
                    <div className="flex items-center text-text-muted mb-3">
                      <Calendar className="h-4 w-4 mr-2" />
                      Currently in 8th class
                    </div>
                    <div className="flex items-start space-x-2">
                      <BookOpen className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <p className="text-text-muted text-sm">
                        Focused on programming (C, C++, Python, Data Structures) and web technologies.
                        Building a comprehensive understanding of software development principles and modern tech stack.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-accent-light rounded-lg">
                <div className="text-2xl font-bold gradient-text">8th</div>
                <div className="text-sm text-text-muted">Current Class</div>
              </div>
              <div className="text-center p-4 bg-accent-light rounded-lg">
                <div className="text-2xl font-bold gradient-text">2+</div>
                <div className="text-sm text-text-muted">Languages Learned</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;