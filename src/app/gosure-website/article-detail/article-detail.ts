import { Component, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticleService } from '../services/article-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-article-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './article-detail.html',
  styleUrls: ['./article-detail.css'],
   encapsulation: ViewEncapsulation.None
})
export class ArticleDetail {
  
  article: any;
  // Current year for the footer if needed
  public currentYear: number = new Date().getFullYear();

  constructor(private route: ActivatedRoute,private articleService: ArticleService) { }



  ngOnInit(): void {
   const id = this.route.snapshot.paramMap.get('id');
    this.article = this.articleService.getArticleById(id);
    // Scroll to top when the component loads
    window.scrollTo(0, 0);
  }

  // Example method to handle "Get Started" click
  onGetStarted(): void {
    console.log('Navigating to signup...');
  }

}
