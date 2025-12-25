export class FormValidator {
    constructor(form) {
        this.form = form;
        this.fields = Array.from(
            form.querySelectorAll('input, textarea, select')
        );
        this.init();
    }

    init() {
        console.log('захожу')
        this.form.setAttribute('novalidate', 'novalidate');

        this.fields.forEach(field => {
            field.addEventListener('input', () => this.validateField(field));
            field.addEventListener('blur', () => this.validateField(field));
        });

        this.form.addEventListener('submit', e => {
            e.preventDefault();

            if (this.validateForm()) {
                this.handleSuccess();
            }
        });
    }

    validateForm() {
        let isValid = true;

        this.fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    validateField(field) {
        this.clearError(field);

        if (field.checkValidity()) {
            field.classList.remove('input-error');
            field.classList.add('input-success');
            return true;
        }

        this.showError(field);
        field.classList.add('input-error');
        field.classList.remove('input-success');

        return false;
    }

    showError(field) {
        const message =
            field.dataset.error || field.validationMessage;

        const error = document.createElement('div');
        error.className = 'form-error';
        error.textContent = message;

        field.parentNode.appendChild(error);
    }

    clearError(field) {
        const error = field.parentNode.querySelector('.form-error');
        if (error) error.remove();
    }

    handleSuccess() {
        const formData = new FormData(this.form);
        let result = 'Успешно отправлено!\n\nДанные формы:\n';

        for (const [name, value] of formData.entries()) {
            result += `${name}: ${value}\n`;
        }

        alert(result);

        this.form.reset();
        this.fields.forEach(field => {
            field.classList.remove('input-success');
        });
    }
}