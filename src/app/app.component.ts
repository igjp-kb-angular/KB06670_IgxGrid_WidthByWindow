import { AfterViewInit, Component, OnInit } from '@angular/core';
import { fromEvent, Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'igx-grid-sample';
  data: any[] = [];
  gridWidth = '';
  resizeObservable$: Observable<Event> | undefined;
  resizeSubscription$: Subscription | undefined;

  ngOnInit() {
    for (let i = 0; i < 10; i++) {
      this.data.push({ id: i, name: `Name ${i}`, age: 30, col1: 'xx', col2: 'xx', col3: 'xx' });
    }

    this.gridWidth = window.innerWidth + 'px';

    this.resizeObservable$ = fromEvent(window, 'resize');
    this.resizeSubscription$ = this.resizeObservable$.subscribe( evt => {
      this.gridWidth = (evt.target as Window).innerWidth + 'px';
    })
  }
}
