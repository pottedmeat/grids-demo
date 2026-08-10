import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TOTAL_COLUMNS } from './data/columns';
import { ROWS_PER_PAGE, ROW_COUNT } from './data/grid-data.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly columnCount = TOTAL_COLUMNS;
  protected readonly rowCount = ROW_COUNT;
  protected readonly pageSize = ROWS_PER_PAGE;
}
