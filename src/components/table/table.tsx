import clsx from 'clsx';
import styles from './table.module.scss';

interface TableItem {
  service?: string;
  product?: string;
  silver: string;
  gold: string;
  platinum: string;
}

interface TableProps {
  title: string;
  data: TableItem[];
}

export function Table({ title, data }: TableProps) {
  return (
    <div className={styles.tableContainer}>
      <table className="min-w-[700px] w-full border-separate border-spacing-0 overflow-hidden rounded-2xl">
        <thead>
          <tr className="bg-[#062b63] text-white">
            <th className="p-4 text-left text-sm font-semibold">{title}</th>

            <th className="p-4 text-center text-sm font-semibold">Silver</th>

            <th className="p-4 text-center text-sm font-semibold">Gold</th>

            <th className="p-4 text-center text-sm font-semibold">Platinum</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => {
            const label = item.service ?? item.product ?? '';

            return (
              <tr
                key={index}
                className={clsx(index % 2 === 0 ? 'bg-[#f5f5f5]' : 'bg-white')}
              >
                <td className="p-4 text-sm text-[#4a4a4a]">{label}</td>

                <td className="p-4 text-center text-sm">{item.silver}</td>

                <td className="p-4 text-center text-sm">{item.gold}</td>

                <td className="p-4 text-center text-sm">{item.platinum}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
