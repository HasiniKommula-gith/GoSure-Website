import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  authorName: string;
  authorImage: string;
  description: string;
}

@Component({
  selector: 'app-blog',
  imports: [CommonModule,RouterLink],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  articles: BlogArticle[] = [
    {
       id: '1',
      category: 'Enterprise AI',
      title: 'The Evolved Enterprise AI Strategy: Moving from Adoption to Immunity',
      authorName: 'Rama Kuppa',
      authorImage: 'assets/images/authors/rama.jpg',
      description: 'AI adoption is no longer the differentiator. The real challenge is building AI strategies that remain resilient amid platform volatility and market shifts.'
    },
    {
      id: '2',
      category: 'Insurance Orchestration',
      title: 'Why Insurance Needs Orchestration More Than Any Other Industry',
      authorName: 'Rama Kuppa',
      authorImage: 'assets/images/authors/rama.jpg',
      description: 'Insurance is not an automation problem but an orchestration challenge. As AI and digital-first models accelerate, insurers need a unifying layer to manage complexity, resilience, and regulatory pressure.',
      
    },
    {
      id:'3',
      category: 'Fleet Insurance',
      title: 'Why Fleet Insurance Distribution Is Broken — And How Brokers Can Reclaim the Advantage',
      authorName: 'Rama Kuppa',
      authorImage: 'assets/images/authors/rama.jpg',
      description: 'Fleet insurance distribution is constrained by fragmented systems and manual workflows. Discover why brokers need a unified digital operating model to regain speed, scale, and growth.'
    },
    {
      id: '4',
      category: 'Insurance AI',
      title: 'AI in Insurance Underwriting: From Manual Risk Assessment to Intelligent Automation',
      authorName: 'Debjit Kanjilal',
      authorImage: 'assets/images/authors/dk.jpg',
      description: 'Artificial Intelligence is transforming underwriting from a manual, judgment-heavy process into a faster, more accurate, and scalable decision engine—reshaping risk assessment, pricing, and operational efficiency across insurers.'
    },
    {
      id:'5',
      category: 'Marine & P&C Insurance',
      title: 'Navigating Risk in Marine Hull & P&C Insurance with Generative AI',
      authorName: 'Debjit Kanjilal',
      authorImage: 'assets/images/authors/dk.jpg',
      description: 'Generative AI is redefining how marine insurers assess geopolitical, climate, and supply-chain risks—enabling real-time intelligence, dynamic underwriting, and proactive claims management in an increasingly volatile world.'
    },
    {
      id: '6',
      category: 'NATCAT Insurance',
      title: 'Reimagining NATCAT Insurance: Weather-Driven Dynamic Pricing for a More Resilient Future',
      authorName: 'Debjit Kanjilal',
      authorImage: 'assets/images/authors/dk.jpg',
      description: 'As climate volatility intensifies, static NATCAT pricing is breaking down. Explore how real-time meteorological intelligence enables adaptive, fair, and resilient pricing.'
    }
  ];
}
