import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-home-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-header.html',
  styleUrl: './home-header.scss'
})
export class HomeHeaderComponent {
  readonly userName = input.required<string>();
  readonly logout = output<void>();
}
