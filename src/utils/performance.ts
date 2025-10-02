// Performance utilities for CommaSystem
// Helps with performance monitoring

export interface PerformanceMetrics {
  loadTime: number;
  domContentLoaded: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  cumulativeLayoutShift?: number;
}

export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetrics;

  private constructor() {
    this.metrics = {
      loadTime: 0,
      domContentLoaded: 0
    };
    this.init();
  }

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  private init(): void {
    // Monitor page load performance
    window.addEventListener('load', () => {
      this.metrics.loadTime = performance.now();
      this.logPerformance();
    });

    // Monitor DOM content loaded
    document.addEventListener('DOMContentLoaded', () => {
      this.metrics.domContentLoaded = performance.now();
    });

    // Monitor Core Web Vitals if available
    if ('PerformanceObserver' in window) {
      this.observeCoreWebVitals();
    }
  }

  private observeCoreWebVitals(): void {
    // First Contentful Paint
    try {
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          this.metrics.firstContentfulPaint = entries[0].startTime;
        }
      }).observe({ entryTypes: ['paint'] });
    } catch (e) {
      console.log('FCP observation not supported');
    }

    // Largest Contentful Paint
    try {
      new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          this.metrics.largestContentfulPaint = entries[entries.length - 1].startTime;
        }
      }).observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      console.log('LCP observation not supported');
    }

    // Cumulative Layout Shift
    try {
      new PerformanceObserver((entryList) => {
        let cls = 0;
        for (const entry of entryList.getEntries()) {
          // Check if entry has hadRecentInput property
          if (!(entry as any).hadRecentInput) {
            cls += (entry as any).value;
          }
        }
        this.metrics.cumulativeLayoutShift = cls;
      }).observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      console.log('CLS observation not supported');
    }
  }

  private logPerformance(): void {
    console.log('🚀 Performance Metrics:', this.metrics);
  }

  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  // Check if user is on slow connection
  isSlowConnection(): boolean {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      return connection.effectiveType === 'slow-2g' || 
             connection.effectiveType === '2g' || 
             connection.effectiveType === '3g';
    }
    return false;
  }

  // Optimize for slow connections
  optimizeForSlowConnection(): void {
    if (this.isSlowConnection()) {
      // Reduce image quality, disable animations, etc.
      document.documentElement.classList.add('slow-connection');
      console.log('🐌 Slow connection detected - optimizing...');
    }
  }
}

// Initialize performance monitoring
export const performanceMonitor = PerformanceMonitor.getInstance();
