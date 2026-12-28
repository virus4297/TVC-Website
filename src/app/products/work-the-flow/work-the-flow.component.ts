import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RevealDirective } from '../../motion/reveal.directive';

interface Job { name: string; where: string; col: number; who?: string; tag?: 'hot' | 'due' | 'cash'; moved?: boolean; key?: string; }

// The stages in the hero timeline. The video beside it uses the same six.
const STAGES = [
  { name: 'Enquiry', text: 'A job comes in' },
  { name: 'Quote', text: 'Send the price' },
  { name: 'Booked', text: 'Your crew gets an alert' },
  { name: 'On site', text: 'Job done in one tap' },
  { name: 'Invoice', text: 'Text it to the customer' },
  { name: 'Paid', text: 'Job closed' },
];

const COLUMNS = ['Enquiry', 'Quoted', 'Scheduled', 'Today', 'Awaiting payment'];

@Component({
  selector: 'app-work-the-flow',
  standalone: true,
  imports: [RouterModule, RevealDirective],
  templateUrl: './work-the-flow.component.html',
  styleUrls: ['../product.css', './work-the-flow.component.css'],
})
export class WorkTheFlowComponent implements OnInit, AfterViewInit, OnDestroy {
  stages = STAGES;
  playing = false;
  @ViewChild('pipelineVideo') private video!: ElementRef<HTMLVideoElement>;
  private reducedMotion = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  columns = COLUMNS;

  // Example board illustration (made-up jobs). Cards move along on a loop.
  jobs: Job[] = ([
    { name: 'Shower screen', where: 'Dandenong', col: 0 },
    { name: 'Broken window', where: 'Springvale', col: 0, tag: 'hot' },
    { name: 'Splashback', where: 'Clayton', col: 1 },
    { name: 'Mirror wall', where: 'Keysborough', col: 1 },
    { name: 'Pool fence', where: 'Berwick', col: 2, who: 'AK' },
    { name: 'Shopfront reglaze', where: 'Cheltenham', col: 2, who: 'JS' },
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
    if (this.reducedMotion) return;
    this.timer = setInterval(() => this.advance(), 2200);
  }

  ngAfterViewInit() {
    if (!this.reducedMotion) this.play();
  }

  toggleVideo() {
    if (this.playing) this.video.nativeElement.pause();
    else this.play();
  }

  private play() {
    // Browsers can refuse to autoplay, such as in low power mode. The cover and play button stay.
    this.video.nativeElement.play().catch(() => {});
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
