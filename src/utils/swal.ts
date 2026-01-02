import Swal from 'sweetalert2';

// Helper to fix Z-Index issue with MUI Dialogs
const fixZIndex = () => {
  const container = Swal.getContainer();
  if (container) {
    container.style.zIndex = '99999';
  }
};

export function swalSucesso(mensagem = '') {
  Swal.fire({
    title: 'Sucesso!',
    text: mensagem,
    icon: 'success',
    didOpen: fixZIndex,
  });
}

export function swalErro(mensagem = '') {
  Swal.fire({
    title: 'Ooops...',
    text: mensagem,
    icon: 'error',
    didOpen: fixZIndex,
  });
}

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    fixZIndex();
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

export function toastSucesso(mensagem = '') {
  Toast.fire({
    icon: 'success',
    title: mensagem,
  });
}

export function toastErro(mensagem = '') {
  Toast.fire({
    icon: 'error',
    title: mensagem,
  });
}

export function toastInfo(mensagem = '') {
  Toast.fire({
    icon: 'info',
    title: mensagem,
  });
}

export function swalConfirmar(mensagem: string, callback: () => void) {
  Swal.fire({
    title: 'Tem certeza?',
    text: mensagem,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Sim, confirmar!',
    cancelButtonText: 'Cancelar',
    didOpen: fixZIndex,
  }).then((result) => {
    if (result.isConfirmed) {
      callback();
    }
  });
}
