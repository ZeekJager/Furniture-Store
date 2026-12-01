import { useLoaderData } from 'react-router-dom';
import day from 'dayjs';
import { formatPrice } from '../utils';

const OrdersList = () => {
  const { orders } = useLoaderData();

  return (
    <div className='mt-10 overflow-x-auto rounded-box border border-base-300'>
      <table className='table'>
        <thead className='bg-base-200 font-mono text-[11px] uppercase tracking-[0.15em]'>
          <tr>
            <th>Order</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th className='hidden sm:table-cell'>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => {
            const { id, date, numItems, total, status } = order;
            return (
              <tr
                key={id}
                className='animate-fade-up transition-colors hover:bg-base-200'
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className='font-mono'>#{id}</td>
                <td>{day(date).format('MMM D, YYYY')}</td>
                <td>{numItems}</td>
                <td className='font-mono'>{formatPrice(total)}</td>
                <td className='hidden sm:table-cell'>
                  <span className='badge badge-ghost font-mono text-[11px] uppercase tracking-wider'>{status}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default OrdersList;
