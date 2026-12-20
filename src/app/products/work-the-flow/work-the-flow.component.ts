import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../../motion/reveal.directive';
import { mailto } from '../../site.config';

interface Job { name: string; where: string; col: number; who?: string; tag?: 'hot' | 'due' | 'cash'; moved?: boolean; key?: string; }

const COLUMNS = ['Enquiry', 'Quoted', 'Scheduled', 'Today', 'Awaiting payment'];

@Component({
  selector: 'app-work-the-flow',
  standalone: true,
  imports: [RouterModule, RevealDirective],
  templateUrl: './work-the-flow.component.html',
  styleUrls: ['../product.css', './work-the-flow.component.css'],
})
export class WorkTheFlowComponent implements OnInit, OnDestroy {
  demoLink = mailto('workTheFlow demo');
  columns = COLUMNS;

  // Example board for the hero illustration (made-up jobs). Cards move along on a loop.
  jobs: Job[] = ([
    { name: 'Shower screen', where: 'Dandenong', col: 0 },
    { name: 'Broken window', where: 'Springvale', col: 0, tag: 'hot' },
    { name: 'Splashback', where: 'Clayton', col: 1 },
    { name: 'Mirror wall', where: 'Keysborough', col: 1 },
    { name: 'Pool fence', where: 'Berwick', col: 2, who: 'AK' },
    { name: 'Shopfront reglaze', where: 'Noble Park', col: 2, who: 'JS' },
    { name: 'Double glazing', where: 'Mulgrave', col: 3, who: 'AK', tag: 'due' },
    { name: 'Sliding door', where: 'Rowville', col: 4, tag: 'cash' },
  ] as Job[]).map(j => ({ ...j, key: j.name }));
  // Which job moves next, in order, so the board keeps flowing left to right.
  private script = ['Sliding door', 'Double glazing', 'Pool fence', 'Splashback', 'Broken window',
    'Shopfront reglaze', 'Shower screen', 'Mirror wall'];
  private i = 0;
  private stamp = 0;
  private timer?: ReturnType<typeof setInterval>;

  jobsIn(col: number) {
    return this.jobs.filter(j => j.col === col);
  }

  ngOnInit() {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = setInterval(() => this.advance(), 2200);
  }

  private advance() {
    const job = this.jobs.find(j => j.name === this.script[this.i % this.script.length])!;
    this.i++;
    // Paid jobs leave the board and come back as a new enquiry.
    job.col = job.col >= COLUMNS.length - 1 ? 0 : job.col + 1;
    job.tag = job.col === 3 ? 'due' : job.col === 4 ? 'cash' : job.col === 0 && job.name === 'Broken window' ? 'hot' : undefined;
    job.who = job.col >= 2 && job.col <= 3 ? (job.who ?? 'SR') : job.who && job.col === 4 ? job.who : undefined;
    job.moved = true;
    job.key = `${job.name}-${++this.stamp}`;
    // Re-create the array so the moved card renders fresh (and animates in) at the bottom of its column.
    this.jobs = [...this.jobs.filter(j => j !== job), job];
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
