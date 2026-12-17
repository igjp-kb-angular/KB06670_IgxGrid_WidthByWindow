import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { fromEvent, map } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent, IgxColumnComponent],
})
export class Home {
  protected readonly data = signal(
    Array.from({ length: 10 }, (_, i) => ({ id: i, name: `Name ${i}`, age: 30, col1: 'xx', col2: 'xx', col3: 'xx' })),
  );

  // ウィンドウ幅が変わるたびに、グリッドの width を書き換える
  protected readonly gridWidth = toSignal(
    fromEvent(window, 'resize').pipe(map(() => `${window.innerWidth}px`)),
    { initialValue: `${window.innerWidth}px` },
  );
}
