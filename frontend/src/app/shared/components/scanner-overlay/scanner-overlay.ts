import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import 'barcode-detector/polyfill';

// BarcodeDetector API — nativa en Chrome/Edge mobile, polyfill para iOS/Firefox/Desktop
type BarcodeDetection = { rawValue: string; format: string };
type BarcodeDetectorApi = { detect: (src: HTMLVideoElement) => Promise<BarcodeDetection[]> };
type BarcodeDetectorCtor = new (options: { formats: string[] }) => BarcodeDetectorApi;

@Component({
  selector: 'app-scanner-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scanner-overlay.html',
  styleUrl: './scanner-overlay.scss'
})
export class ScannerOverlayComponent implements AfterViewInit, OnDestroy {
  @ViewChild('videoEl') private videoEl!: ElementRef<HTMLVideoElement>;

  readonly title = input('Escáner');
  readonly scanned = output<string>();
  readonly close = output<void>();

  protected readonly error = signal<string | null>(null);

  private readonly cdr = inject(ChangeDetectorRef);
  private stream: MediaStream | null = null;
  private detector: BarcodeDetectorApi | null = null;
  private scanning = false;

  ngAfterViewInit(): void {
    this.startCamera();
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }

  private async startCamera(): Promise<void> {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      this.videoEl.nativeElement.srcObject = this.stream;
      await this.videoEl.nativeElement.play();
      this.initDetector();
    } catch {
      this.error.set('No se pudo acceder a la cámara. Verifica los permisos.');
      this.cdr.markForCheck();
    }
  }

  private initDetector(): void {
    const Ctor = (window as Window & { BarcodeDetector?: BarcodeDetectorCtor }).BarcodeDetector;
    if (!Ctor) {
      this.error.set('No se pudo inicializar el escáner. Intenta recargar la página.');
      this.cdr.markForCheck();
      return;
    }
    this.detector = new Ctor({ formats: ['qr_code', 'code_128', 'code_39', 'ean_13', 'ean_8'] });
    this.scanning = true;
    this.scanFrame();
  }

  private async scanFrame(): Promise<void> {
    if (!this.scanning || !this.detector) return;

    const video = this.videoEl.nativeElement;
    if (video.readyState >= 2) {
      try {
        const results = await this.detector.detect(video);
        if (results.length > 0) {
          this.scanning = false;
          this.scanned.emit(results[0].rawValue);
          return;
        }
      } catch { /* frame no disponible, continuar */ }
    }

    if (this.scanning) {
      requestAnimationFrame(() => this.scanFrame());
    }
  }

  protected onClose(): void {
    this.stopCamera();
    this.close.emit();
  }

  private stopCamera(): void {
    this.scanning = false;
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
  }
}
