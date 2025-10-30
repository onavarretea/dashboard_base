import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { divisionColor } from 'app/main/apps/constants/division-colors';
import { globalDisponibilityRatios } from 'app/main/apps/constants/global-disponibility-ratios';
import { MiningDivisionNames } from 'app/main/apps/constants/mining-division-name';
import { MiningDivision } from 'app/main/enums/mining-division';
import { firstDayOfNthMonth } from 'app/main/utils/first-day';
import { ApexAxisChartSeries, ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
    selector: 'app-global-disponibility-chart',
    templateUrl: './global-disponibility-chart.component.html',
    styleUrls: ['./global-disponibility-chart.component.scss'],
    standalone: true,
    imports: [NgApexchartsModule],
})
export class GlobalDisponibilityChartComponent implements OnChanges {
  @Input() chartSeries: ApexAxisChartSeries;
  @Input() selectedChart: MiningDivision;
  chartOptions: ApexOptions = {
    chart: {
      fontFamily: 'inherit',
      foreColor: 'inherit',
      height: 200,
      width: 475,
      type: 'area',
      // stacked: true,
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    dataLabels: {
      enabled: false,
      enabledOnSeries: [0],
      background: {
        borderWidth: 0,
      },
    },
    grid: {
      borderColor: '#2F3744',
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    legend: {
      show: false,
    },
    plotOptions: {
      bar: {
        columnWidth: '75%',
      },
    },
    states: {
      hover: {
        filter: {
          type: 'darken',
          value: 0.75,
        },
      },
    },
    stroke: {
      width: [3, 0],
    },
    tooltip: {
      theme: 'dark',
      style: {
        fontSize: '1em',
      },
      custom: function ({ w }) {
        let title = w.globals.tooltip.tooltipTitle;
        let total = 0;
        let items = "";
        w.globals.tooltip.ttItems.forEach(x => {
          let yLabel = x.querySelector('.apexcharts-tooltip-text-y-label');
          const [operation, code, division] = yLabel.textContent.slice(0, -2).split(';;')
          let ratio = 1;
          if (!!operation && !!code) {
            // ratio = globalDisponibilityRatios[operation][code];
            yLabel.textContent = MiningDivisionNames[division];
          }
          let yValue = x.querySelector('.apexcharts-tooltip-text-y-value');
          total += Number(yValue.textContent);
          // yValue.textContent = `${(Number(yValue.textContent)).toFixed(2)}%`;
          yValue.textContent = `${(Number(yValue.textContent) / ratio).toFixed(2)}%`;
          const html = `<div class="apexcharts-tooltip-series-group apexcharts-active" style="order: 1; display: flex;">${x.innerHTML}</div>`;
          items = items + html;
        });
        // title.textContent = `dis global corp: ${total.toFixed(2)}%`;
        title.textContent = 'DISPONIBILIDAD GLOBAL CORP';
        return title.outerHTML + items;
      }
    },
    xaxis: {
      labels: {
        show: false,
        formatter(value: string | number) {
          const monthsInSpanish = [
            'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
            'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
          ];
          if (!value || value as number < 0) return;
          const date = typeof value === 'number'
            ? firstDayOfNthMonth(13 - value) : value
          const [year, month] = date.split('-');
          const transformedDate = `${monthsInSpanish[parseInt(month, 10) - 1]} ${year}`;

          return transformedDate;
        },
      },
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
    },
    yaxis: {
      tickAmount: 3,
      min: 0,
      max: 100,
      labels: {
        show: true,
        offsetX: -16,
        style: {
          colors: '#8292AA'
        },
      },
    }
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.selectedChart) {
      this.chartOptions.colors = this.chartSeries
        .map((chart) => {
          const [_operation, _code, division] = chart.name.split(';;')
          return division === changes.selectedChart.currentValue
            ? divisionColor[division] : '#747578'
        });
    }
  }
}
