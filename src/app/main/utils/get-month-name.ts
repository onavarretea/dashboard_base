export function getMonthName(dateString: string): string {
    // Lista de nombres de los meses
    const months = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    // Extraer el número del mes desde el string (considerando que está en formato YYYY-MM-DD)
    const monthIndex = parseInt(dateString.split('-')[1], 10) - 1; // Restar 1 para obtener índice 0-11

    // Devolver el nombre del mes
    return months[monthIndex];
}
