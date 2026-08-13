import { Okalit, defineElement, html } from "@okalit/core";

import styles from "./liapf-alert.css?inline";

@defineElement({
  tag: "liapf-alert",
  styles: [styles],
  props: [
    { isOpen: { type: Boolean, value: false } },
    { title: { type: String, value: '' } },
    { icon: { type: String, value: '' } },
    { iconColor: { type: String, value: '' } },
    { subtitle: { type: String, value: '' } },
    { content: { type: Array, value: [] } },
    { actions: { type: Array, value: [] } },
    { hideBody: { type: Boolean, value: false } },
  ],
})
export class LiapfAlert extends Okalit {
  onAfterRender(_) {
    this.handleModalState(this.isOpen.value);
  }

  onDestroy() {
    this.toggleBodyScroll(false);
  }

  handleModalState(open) {
    if (!this.isConnected) return;

    const dialog = this.shadowRoot?.querySelector('dialog');

    if (dialog) {
      if (open) {
        if (!dialog.open) {
          dialog.showModal();
          this.toggleBodyScroll(true);
        }
      } else {
        if (dialog.open) {
          dialog.close();
          this.toggleBodyScroll(false);
        }
      }
    }
  }

  toggleBodyScroll(lock) {
    if (lock) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
  }

  closeModal() {
    if (!this.isOpen.value) return;

    this.isOpen.value = false;
    this.handleModalState(false);
    this.output('on:close');
  }

  handleOverlayClick(event) {
    if (event.target.classList.contains('alert-overlay')) {
      this.closeModal();
    }
  }

  render() {
    return html`
        <dialog @close="${() => this.closeModal()}">
          <div class="alert-overlay" @click="${(e) => this.handleOverlayClick(e)}">
            
            <section class="alert-container ">
              <header>
                <h3>${this.title.value}</h3>
                <liapf-simple-button
                  variant="primary"
                  circle
                  outline
                  @on:click=${() => this.closeModal()}
                >x</liapf-simple-button>
              </header>
              
              <div class="modal-body" style="${this.hideBody.value ? 'text-align: start; padding: 10px;' : ''}">
                ${this.hideBody.value
        ? ''
        : html`
                  <liapf-icons icon="${this.icon.value}" color="${this.iconColor.value}" size="90"></liapf-icons>
                  <p>${this.subtitle.value}</p>
                  ${this.content.value.map((item) => item)}
                `
      }
                <slot></slot>
              </div>
  
              <div class="modal-actions">
                ${this.actions.value.map(
        (action) => html`
                  <liapf-simple-button
                    variant="${action.variant || 'primary'}"
                    outline="${action.outline || false}"
                    only-text="${action.onlyText || false}"
                    @on:click=${() => {
            if (action.onClick) action.onClick();
            if (action.closeOnClick) this.closeModal();
          }}
                  >${action.label}</liapf-simple-button>
                `,
      )}
              </div>
            </section>
  
          </div>
        </dialog>
    `;
  }
}
