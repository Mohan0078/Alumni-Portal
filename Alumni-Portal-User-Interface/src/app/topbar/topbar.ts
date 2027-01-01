import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-topbar',
  imports: [],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
  pageName: string = '';
  constructor(private router : Router, private activatedRoute: ActivatedRoute){

  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        let route = this.activatedRoute;

        while (route.firstChild) {
          route = route.firstChild;
        }

        this.pageName = route.snapshot.data['title'] || '';
      });
  }

logout() : void {
localStorage.removeItem('accessToken');
this.router.navigate(['/login']);
}

}
