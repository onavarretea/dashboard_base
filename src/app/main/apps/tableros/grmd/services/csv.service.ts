import { Injectable } from "@angular/core";
import * as XLSX from 'xlsx';

type KPIRecord = {
    name: string;
    area_name: string;
    kpi: string;
    semanal_value?: number;
    semanal_programa?: number;
    mensual_value?: number;
    mensual_programa?: number;
    anual_value?: number;
    anual_programa?: number;
    level: number,
    position: number,
    area_level: number,
    area_position: number,
};

@Injectable({
    providedIn: "root",
})
export class CsvService {
    dataExcel: any[];
    tituloSemanal: string;
    tituloMensual: string;
    tituloAnual: string;

    setDataExcel(dataExcel: any[]): void {
        this.dataExcel = dataExcel;
    }

    setTitles(tituloSemanal: string, tituloMensual: string, tituloAnual: string): void {
        this.tituloSemanal = tituloSemanal;
        this.tituloMensual = tituloMensual;
        this.tituloAnual = tituloAnual;
    }

    sortData(data: KPIRecord[], order: any[]): KPIRecord[] {
        return data.sort((a, b) => {
            // Primero, ordenamos por `position`
            if (a.position !== b.position) {
                return a.position - b.position;
            }
    
            // Si `position` es el mismo, ordenamos por `name`
            const nameComparison = a.name.localeCompare(b.name);
            if (nameComparison !== 0) {
                return nameComparison;
            }
    
            // Si `name` es el mismo, ordenamos por `kpi` según el orden especificado
            return order.indexOf(a.kpi) - order.indexOf(b.kpi);
        });
    }

     exportToExcel(data: any[]): void {
        let initRowIndexData: number = 1;
        const workbook = XLSX.utils.book_new();
        let workSheet;
        const workSheetData = [];
        const sortedData: any[] = [];
        const mergedData = this.mergeData(data);        
        mergedData.forEach(element => {
            sortedData.push(this.sortData(element.data, element.order));
        });
        console.log("sortedData", sortedData);

        const totalRows = sortedData.reduce((acc, item) => {
            return acc + item.length + 4;
            
        }, 0);
        
        // INICIALIZAR LAS FILAS COMO ARREGLOS VACIOS
        this.initializeWorksheetRows (workSheetData, totalRows);
    
        sortedData.forEach((table, tableIndex) => {
            // Ajustar la fila inicial para cada tabla
            let currentRow = initRowIndexData;
    
            // Titulo Semanal
            workSheetData[currentRow][2] = { v: `SEMANA DEL ${this.tituloSemanal}`, s: { alignment: { vertical: 'center', horizontal: 'center' } } };
    
            // Headers tabla semanal
            workSheetData[currentRow + 1][2] = { v: 'REAL' };
            workSheetData[currentRow + 1][3] = { v: 'PROGRAMA' };
            workSheetData[currentRow + 1][4] = { v: 'VARIACIÓN' };
    
            // Titulo Mensual
            workSheetData[currentRow][6] = { v: `ACUMULADO MES DE ${this.tituloMensual.toUpperCase()}`, s: { alignment: { vertical: 'center', horizontal: 'center' } } };
    
            // Headers tabla mensual
            workSheetData[currentRow + 1][6] = { v: 'REAL' };
            workSheetData[currentRow + 1][7] = { v: 'PROGRAMA' };
            workSheetData[currentRow + 1][8] = { v: 'VARIACIÓN' };
    
            // Titulo Anual
            workSheetData[currentRow][10] = { v: `ACUMULADO DEL ${this.tituloAnual}`, s: { alignment: { vertical: 'center', horizontal: 'center' } } };
    
            // Headers tabla anual
            workSheetData[currentRow + 1][10] = { v: 'REAL' };
            workSheetData[currentRow + 1][11] = { v: 'PROGRAMA' };
            workSheetData[currentRow + 1][12] = { v: 'VARIACIÓN' };
    
            table.forEach((element, elementIndex) => {
                // Ajustar la fila de inicio para cada fila de datos
                let rowIndex = currentRow + elementIndex + 2;
    
                // Datos del título
                workSheetData[rowIndex][0] = { v: element.name, s: { alignment: { vertical: 'center', horizontal: 'center' }, fill: { fgColor: { rgb: 'FF0000' } } } };
    
                // Nombres KPI
                workSheetData[rowIndex][1] = { v: element.area_name };
    
                // Valores KPI Semanal
                workSheetData[rowIndex][2] = { v: `${Number(element.semanal_value).toFixed(2)}%` };
                workSheetData[rowIndex][3] = { v: `${Number(element.semanal_programa).toFixed(2)}%` };
                workSheetData[rowIndex][4] = { v: `${Number(element.semanal_value - element.semanal_programa).toFixed(2)}%` };
    
                // Valores KPI Mensual
                workSheetData[rowIndex][6] = { v: `${Number(element.mensual_value).toFixed(2)}%` };
                workSheetData[rowIndex][7] = { v: `${Number(element.mensual_programa).toFixed(2)}%` };
                workSheetData[rowIndex][8] = { v: `${Number(element.mensual_value - element.mensual_programa).toFixed(2)}%` };
    
                // Valores KPI Anual
                workSheetData[rowIndex][10] = { v: `${Number(element.anual_value).toFixed(2)}%` };
                workSheetData[rowIndex][11] = { v: `${Number(element.anual_programa).toFixed(2)}%` };
                workSheetData[rowIndex][12] = { v: `${Number(element.anual_value - element.anual_programa).toFixed(2)}%` };
            });
    
            // Incrementar `initRowIndexData` para la siguiente tabla
            initRowIndexData += table.length + 4; // Ajusta el `+ 5` según sea necesario para dejar espacio entre las tablas
        });
    
        workSheet = XLSX.utils.aoa_to_sheet(workSheetData);
    
        // Definir ancho de columnas
        const cols = [
            { wch: 30 },
            { wch: 35 },
            { wch: 10 },
            { wch: 10 },
            { wch: 10 },
            { wch: 2 },
            { wch: 10 },
            { wch: 10 },
            { wch: 10 },
            { wch: 2 },
            { wch: 10 },
            { wch: 10 },
            { wch: 10 }
        ];
        workSheet['!cols'] = cols;
    
        workSheet["!merges"] = [
            { s: { r: initRowIndexData, c: 2 }, e: { r: initRowIndexData, c: 4 } },
            { s: { r: initRowIndexData, c: 6 }, e: { r: initRowIndexData, c: 8 } },
            { s: { r: initRowIndexData, c: 10 }, e: { r: initRowIndexData, c: 12 } }
        ];
    
        // Agregar hoja al libro
        XLSX.utils.book_append_sheet(workbook, workSheet, 'grmd');
    
        // Exportar el archivo Excel
        XLSX.writeFile(workbook, 'reporte.xlsx');
    }

    mergeData(data: any[]): any[] {
        // Usamos un objeto como acumulador para agrupar los elementos por `group`
        const groupedData = data.reduce((acc, item) => {
            if (!acc[item.group]) {
                // Si el grupo no existe en el acumulador, lo agregamos
                acc[item.group] = { ...item, data: [...item.data] };
            } else {
                // Si el grupo ya existe, combinamos los arreglos `data`
                acc[item.group].data = [...acc[item.group].data, ...item.data];
            }
            return acc;
        }, {});
    
        // Convertimos el objeto `groupedData` en un arreglo
        return Object.values(groupedData);
    }

    initializeWorksheetRows (workSheet: any[], rows: number): void {
        for (let i = 0; i < rows; i++) {
            workSheet[i] = [];
        }
    }

}