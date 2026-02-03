import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { Layout } from './layout/layout';
import { Home } from './home/home';
import { Platform } from './platform/platform';
import { Blog } from './blog/blog';
import { ArticleDetail } from './article-detail/article-detail';
import { Contact } from './contact/contact';



export const routes: Routes = [
  {
    path: '',
    component: Layout, // The parent wrapper (Navbar/Footer)
    children: [
      { path: 'home', component: Home },
      { path: 'platform', component: Platform },
      { path: 'blog', component: Blog },
      {path:'contact',component: Contact},
     
      { path: 'article/:id', component: ArticleDetail },
     
      { path: '', redirectTo: 'home', pathMatch: 'full' },
   
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule,]
})
export class GosureWebsiteModule { }