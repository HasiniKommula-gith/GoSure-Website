import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
import {  AfterViewInit, ElementRef, ViewChild } from '@angular/core';




interface OrchestratorTier {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

@Component({
  selector: 'app-platform',
  imports: [CommonModule],
  templateUrl: './platform.html',
  styleUrl: './platform.css',
  standalone: true
})
export class Platform {
  @ViewChild('track', { static: true })
  track!: ElementRef<HTMLDivElement>;

  private autoplayTimer!: number;
  private cardWidth = 0;

  ngAfterViewInit() {
    this.calculateCardWidth();
    this.startAutoPlay();

    window.addEventListener('resize', this.calculateCardWidth);
    const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Ensures it stays visible
      }
    });
  }, observerOptions);

  // Select all cards and banners that need the scroll-up effect
  const targets = document.querySelectorAll('.abstraction-banner, .abstraction-card, .orchestrator-card, .pp-container, .advantage-card');
  
  targets.forEach(target => {
    target.classList.add('reveal'); // Dynamically add the base transition class
    observer.observe(target);
  });
  }

  calculateCardWidth = () => {
    const firstCard =
      this.track.nativeElement.querySelector('.orchestrator-card') as HTMLElement;

    if (firstCard) {
      const gap = 30; // same as CSS gap
      this.cardWidth = firstCard.offsetWidth + gap;
    }
  };

  startAutoPlay() {
    this.pauseAutoPlay();

    this.autoplayTimer = window.setInterval(() => {
      const trackEl = this.track.nativeElement;

      trackEl.scrollBy({
        left: this.cardWidth,
        behavior: 'smooth'
      });

      // Loop back smoothly
      if (
        trackEl.scrollLeft + trackEl.clientWidth >=
        trackEl.scrollWidth - this.cardWidth
      ) {
        setTimeout(() => {
          trackEl.scrollTo({ left: 0, behavior: 'smooth' });
        }, 600);
      }
    }, 3200);
  }

  pauseAutoPlay() {
    clearInterval(this.autoplayTimer);
  }

  ngOnDestroy() {
    this.pauseAutoPlay();
    window.removeEventListener('resize', this.calculateCardWidth);
  }

  orchestrationCards = [
    {
      icon: '💾',
      title: 'Data Orchestrator',
      description:
        'Intelligently routes, transforms, and synchronizes data across systems. Ensures data flows seamlessly from multiple sources to unified operational datasets.',
      points: [
        'Unified operational data layer',
        'Real-time data synchronization',
        'Context-aware data transformation'
      ]
    },
    {
      icon: '⚙️',
      title: 'Process Orchestrator',
      description:
        'Automates workflow and business process management. Coordinates complex multi-step operations with intelligent decision-making.',
      points: [
        'End-to-end workflow automation',
        'Rule-driven decision engines',
        'AI-powered process optimization'
      ]
    },
    {
      icon: '🖥️',
      title: 'UI Orchestrator',
      description:
        'Generates dynamic, role-based user experiences on demand, aligned to context and function.',
      points: [
        'Dynamic UI generation',
        'Role-based personalization',
        'Seamless, responsive experiences'
      ]
    }
  ];

  exampleData = {
    title: 'Example: Claim Management System',
    prompt: `Build a claims management system that captures FNOL across voice and digital channels,
routes tickets based on rules, generates departmental reports, and integrates with ERP.`,
    delivers: [
      'Multi-channel FNOL intake (voice, email, web, API)',
      'Intelligent ticket classification and routing',
      'Automated, end-to-end claims workflows',
      'Real-time dashboards and operational reports',
      'Bi-directional ERP integration'
    ],
    footerNote: 'Time to deployment: Days, not months.'
  };
 
  featureCards = [
  {
    icon: '🚀',
    title: 'Fast to Build',
    subtitle: 'Accelerate from concept to production',
    points: [
      'No-code visual development cuts build time by up to 90%',
      'Pre-built templates for common insurance workflows',
      'Reusable components and function libraries',
      'AI-assisted development from natural language prompts',
      'Instant preview and testing environments'
    ]
  },
  {
    icon: '🔄',
    title: 'Ability to Upgrade',
    subtitle: 'Continuous improvement. Zero downtime',
    points: [
      'Built-in version control and instant rollback',
      'Zero-downtime deployments',
      'A/B testing for new features',
      'Automated regression testing',
      'Seamless integration updates'
    ]
  },
  {
    icon: '⚡',
    title: 'Microservices Deployment',
    subtitle: 'Modern architecture designed for resilience',
    points: [
      'Containerized microservices for flexibility and speed',
      'Independent scaling of services',
      'Fault isolation for higher reliability',
      'API-first architecture',
      'Intelligent routing through service mesh'
    ]
  },
  {
    icon: '📈',
    title: 'Scalable Environment',
    subtitle: 'Built to grow with your business',
    points: [
      'Auto-scaling based on real-time demand',
      'Multi-region deployment support',
      'Intelligent load balancing and traffic management',
      'Database sharding and replication',
      'CDN integration for global performance'
    ]
  },
  {
    icon: '✅',
    title: 'Compliance Ready',
    subtitle: 'Built-in Governance and Security',
    points: [
      'SOC 2 Type II certified infrastructure',
      'GDPR, HIPAA, and industry-specific compliance readiness',
      'Automated audit logs and trails',
      'Role-based access control (RBAC)',
      'Encryption at rest and in transit',
      'Regular security audits and penetration testing'
    ]
  }
];

title = 'The GoSure Advantage';

  points = [
    {
      text: 'Abstraction shields from volatility'
    },
    {
      text: 'Orchestration coordinates intelligence'
    },
    {
      text: 'SDLC on Steroids delivers at unprecedented speed'
    }
  ];

  quote =
    'Together, they form the operating system for the future of insurance.';





}
