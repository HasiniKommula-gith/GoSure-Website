import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation } from '@angular/core';
import { GosureWebsiteModule } from "../gosure-website-module";
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
 
})
export class Home {
  pillars = [
    { num: 1, title: 'Top-Line Acceleration', desc: 'Unlock Revenue from Existing Customers and New Market Opportunities' },
    { num: 2, title: 'Bottom-Line Efficiency', desc: 'Transform Underwriting and Claims with Intelligent Automation' },
    { num: 3, title: 'AI Powered Automation', desc: 'AI-driven Decision Intelligence for every process' }
  ];
  
  
  stats = [
    { value: '95%', label: 'Processing Time Reduction' },
    { value: '90%', label: 'Cross-Sell Success Rate' },
    { value: '2-4hrs', label: 'Underwriting TAT' },
    { value: '100%', label: 'Automation Capability' }
  ];

  aiFeatures = [
    {
      title: 'Unified Data Platform',
      desc: 'From Fragmented Data to a Single Source of Intelligence',
      points: [
        'Breaks down data silos across all operations',
        'Unified data fabric with metadata tagging',
        'Context-aware foundation for real-time decisions'
      ]
    },
    {
      title: 'Intelligent Evaluation',
      desc: 'Every Check. Configurable. Explainable. AI-Ready',
      points: [
        'MCP-ready architecture for AI orchestration',
        'Configure checks without code',
        'Supports APIs, scripts, and AI queries',
        'Intelligent actions based on outcomes'
      ]
    },
    {
      title: 'Customer & Corporate Portal',
      desc: 'Right Information. Right User. Right Time.',
      points: [
        '360° view for intermediaries',
        'Customer access to policies and claims',
        'Personalized, role-based views',
        'Seamless digital experience'
      ]
    }
  ];
  ngAfterViewInit() {
   const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Triggers slightly before the element is fully in view
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // IMPORTANT: Stop observing once it's visible so it never resets to blank
        observer.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  // Grab every element with the 'reveal' class
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}
}

