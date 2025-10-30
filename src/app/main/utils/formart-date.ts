export function formatDate(Date: Date): string {
    const year = Date.getFullYear();
    const mes = String(Date.getMonth() + 1).padStart(2, '0');
    const dia = String(Date.getDate()).padStart(2, '0');
    const fechaFormateada = `${year}-${mes}-${dia}`;

    return fechaFormateada;
}
