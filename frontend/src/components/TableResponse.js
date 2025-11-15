import React from 'react';

/**
 * TableResponse Component
 * 
 * Displays structured data in a formatted table.
 * Dynamically generates table headers based on data keys.
 * Supports dark mode styling.
 * 
 * @param {Array} tableData - Array of objects to display in table
 * @param {string} description - Optional description text above table
 */
const TableResponse = ({ tableData, description }) => {
  // Return null if no data provided
  if (!tableData || tableData.length === 0) {
    return null;
  }

  // Extract column keys from first data object
  // Assumes all objects have the same structure
  const keys = Object.keys(tableData[0]);

  return (
    <div className="mt-4 space-y-3">
      {description && (
        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
          {description}
        </p>
      )}
      <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              {keys.map((key, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  {/* Format key: capitalize first letter, add space before capitals */}
                  {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {tableData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                {keys.map((key, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100"
                  >
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableResponse;

