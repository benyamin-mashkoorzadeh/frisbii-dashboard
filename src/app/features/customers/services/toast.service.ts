import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal } from '@angular/cdk/portal';
import { inject, Injectable } from '@angular/core';
import { Toast } from '../../../shared/components/toast/toast'

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private overlay = inject(Overlay)

  private overlayRef: OverlayRef | null = null
  private hideTimeout:ReturnType<typeof setTimeout> | null = null

  success(message: string) {
    this.show(message, 'success')
  }

  error(message: string) {
    this.show(message, 'error')
  }

  private show(message: string, type: 'success' | 'error') {
    this.clear()

    const positionStrategy = this.overlay
    .position()
    .global()
    .top('20px')
    .right('20px')

    this.overlayRef = this.overlay.create({
      hasBackdrop: false,
      positionStrategy,
      scrollStrategy: this.overlay.scrollStrategies.noop()
    })

    const portal = new ComponentPortal(Toast)
    const componentRef = this.overlayRef.attach(portal)

    componentRef.setInput('message', message)
    componentRef.setInput('type', type)

    this.hideTimeout = setTimeout(() => {
      this.clear()
    }, 3000)
  }
  private clear() {
    if(this.hideTimeout) {
      clearTimeout(this.hideTimeout)
      this.hideTimeout = null
    }

    if(this.overlayRef) {
      this.overlayRef.dispose()
      this.overlayRef = null
    }
  }
}
