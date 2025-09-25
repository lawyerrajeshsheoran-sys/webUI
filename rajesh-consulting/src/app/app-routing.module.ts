import { NgModule } from '@angular/core';
import { HomeComponent } from './pages/home/home.component';
import { JournalsComponent } from './pages/journals/journals.component';
import { Routes, RouterModule } from '@angular/router';
import { ContactComponent } from './pages/contact/contact.component';


const routes: Routes = [
   { path: '', component: HomeComponent },
  { path: 'journals', component: JournalsComponent },
  { path: 'contact', component: ContactComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
