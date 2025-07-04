export async function submitToRDStation(email: string): Promise<void> {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(`Simulação de envio para RD Station com e-mail: ${email}`);
      resolve();
    }, 500);
  });
}
