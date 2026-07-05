import { toastController } from '@ionic/vue';

export async function showToast(message: string, color: 'success' | 'danger' | 'warning' | 'medium' = 'medium') {
  const toast = await toastController.create({
    message,
    duration: 2800,
    position: 'top',
    color
  });

  await toast.present();
}
