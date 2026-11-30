import { useLoaderData } from 'react-router-dom';
import day from 'dayjs';
import { formatPrice } from '../utils';

const OrdersList = () => {
  const { orders, meta } = useLoaderData();

  return (
    <div className='mt-8'>
      <h4 className='mb-4 capitalize'>
        total orders : {meta.pagination.total}
      </h4>
      <div className='overflow-x-auto'>
        <table className='table table-zebra'>
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th className='hidden sm:table-cell'>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const { id, date, numItems, total, status } = order;
              return (
                <tr key={id}>
                  <td>#{id}</td>
                  <td>{day(date).format('MMM D, YYYY')}</td>
                  <td>{numItems}</td>
                  <td>{formatPrice(total)}</td>
                  <td className='hidden sm:table-cell'>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default OrdersList;
