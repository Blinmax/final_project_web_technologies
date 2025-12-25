export class Modal {
    constructor() {
        this.overlay = document.createElement('div');
        this.overlay.className = 'modal-overlay';

        this.modal = document.createElement('div');
        this.modal.className = 'modal';

        this.closeBtn = document.createElement('button');
        this.closeBtn.className = 'modal-close';
        this.closeBtn.innerHTML = '×';

        this.modal.appendChild(this.closeBtn);
        this.overlay.appendChild(this.modal);
        document.body.appendChild(this.overlay);

        this.bindEvents();
    }

    bindEvents() {
        this.closeBtn.addEventListener('click', () => this.close());

        this.overlay.addEventListener('click', e => {
            if (e.target === this.overlay) this.close();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') this.close();
        });
    }

    open(content) {
        this.modal.querySelectorAll(':not(.modal-close)').forEach(el => el.remove());

        this.modal.appendChild(this.closeBtn);
        this.modal.appendChild(content);

        this.overlay.classList.add('active');
    }

    close() {
        this.overlay.classList.remove('active');
    }

    getContentRoot() {
        return this.modal;
    }
}
