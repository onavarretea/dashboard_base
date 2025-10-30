import { Component, Input } from '@angular/core';
import { ChartData } from 'app/main/interfaces/chart-data';
import { hoursToTime } from 'app/main/utils/hours-to-time';
import { getLastDateBasedOnDay } from 'app/main/utils/get-last-date-based-on-day';
import { ApexOptions, NgApexchartsModule } from 'ng-apexcharts';

@Component({
    selector: 'app-simple-line-chart',
    templateUrl: './simple-line-chart.component.html',
    standalone: true,
    imports: [NgApexchartsModule],
})
export class SimpleLineChartComponent {
    @Input() color: string;
    @Input() data: ChartData[];
    @Input() name: string;

    chartOptions: ApexOptions = {
      stroke: {
        curve: 'smooth',
        width: 2,
      },
      chart: {
        type: 'line',
        height: 90,
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
      },
      grid: {
        show: false,
      },
      tooltip: {
        theme       : 'dark',
        style: {
          fontSize: '1em'
        },
        custom: function ({ w }) {
          const [kpi] = w.globals.seriesNames;
          let title = w.globals.tooltip.tooltipTitle;
          const day = title.textContent;
          title.textContent = getLastDateBasedOnDay(day);
          let items = "";
          w.globals.tooltip.ttItems.forEach(x => {
            let yValue = x.querySelector('.apexcharts-tooltip-text-y-value');
            switch (kpi) {
              case 'Disponibilidad':
              case 'Utilización':
              case 'Molienda':
              case 'Apilamiento':
              case 'Fusión':
                yValue.textContent = `${yValue.textContent}%`;
                break;
              case 'TMEF':
              case 'TMPR':
                yValue.textContent = hoursToTime(yValue.textContent);
                break;
              default:
                break;
            }
            const html = `<div class="apexcharts-tooltip-series-group apexcharts-active" style="order: 1; display: flex;">${x.innerHTML}</div>`;
            items = items + html;
          });
          return title.outerHTML + items;
        }
      },
      xaxis: {
        labels: {
          show: false,
        },
        axisTicks: {
          show: false,
        },
        axisBorder: {
          show: false,
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        labels: {
          show: false,
        }
      },
    }
}
