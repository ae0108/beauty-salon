const Table = ({ data = [], columns = [], actions }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse rounded-2xl overflow-hidden">
        <thead>
          <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
            {columns.map((col) => (
              <th key={col} className="px-6 py-4 text-left">
                {col}
              </th>
            ))}

            {actions && (
              <th className="px-6 py-4 text-center">
                Действия
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className="border-t hover:bg-gray-50 transition"
            >
              {columns.map((col) => (
                <td key={col} className="px-6 py-4 text-gray-700">
                  {row[col]}
                </td>
              ))}

              {actions && (
                <td className="px-6 py-4 text-center">
                  {actions(row)}
                </td>
              )}
            </tr>
          ))}

          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="text-center py-10 text-gray-400"
              >
                Нет данных
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;