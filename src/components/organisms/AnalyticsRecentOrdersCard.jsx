const ANALYTICS_RECENT_ORDERS = [
  {
    product: "TailGrids",
    category: "UI Kits",
    flagSrc: null,
    flagKey: "usaSquare",
    cr: "Dashboard",
    value: "$12,499",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/[90%]",
    imgClass: "size-5 rounded-sm object-fill",
  },
  {
    product: "GrayGrids",
    category: "Templates",
    flagKey: "ukSquare",
    cr: "Dashboard",
    value: "$5498",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/[90%]",
    imgClass: "size-5 rounded-lg object-fill",
  },
  {
    product: "Uideck",
    category: "Templates",
    flagKey: "sudanSquare",
    cr: "Dashboard",
    value: "$4621",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/[90%]",
    imgClass: "size-5 rounded-sm object-fill",
  },
  {
    product: "FormBold",
    category: "SaaS",
    flagKey: "bangladeshSquare",
    cr: "Dashboard",
    value: "$13843",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/90",
    imgClass: "size-5 rounded-sm object-fill",
  },
  {
    product: "NextAdmin",
    category: "Templates",
    flagKey: "icelandSquare",
    cr: "Dashboard",
    value: "$7523",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/90",
    imgClass: "size-5 rounded-sm object-fill",
  },
  {
    product: "Form Builder",
    category: "Templates",
    flagKey: "norwaySquare",
    cr: "Dashboard",
    value: "$1,377",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/90",
    imgClass: "size-5 rounded-sm object-fill",
  },
  {
    product: "AyroUI",
    category: "Templates",
    flagKey: "franceSquare",
    cr: "Dashboard",
    value: "$599,00",
    nameClass:
      "py-3 ps-4 text-start text-sm font-medium text-gray-800 sm:ps-6 dark:text-white/90",
    imgClass: "size-5 rounded-sm object-fill",
  },
];

export function AnalyticsRecentOrdersCard({ flags }) {
  return (
    <div className="col-span-12 xl:col-span-7">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[3%] sm:px-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
              Recent Orders
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="focus-visible:ring-3 focus-visible:outline-hidden inline-flex select-none items-center justify-center gap-2 rounded-[10px] border border-gray-300 bg-transparent px-4 py-2.5 text-sm font-medium text-gray-700 shadow-theme-xs outline-none transition-all hover:bg-gray-50 hover:text-gray-800 focus-visible:ring-gray-300/50 active:translate-y-px disabled:pointer-events-none disabled:border-gray-200 disabled:bg-white disabled:text-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white dark:disabled:border-gray-800 dark:disabled:bg-gray-900 dark:disabled:text-gray-600"
            >
              <svg
                className="size-5"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M14.653 5.905a2.57 2.57 0 00-5.141 0m5.141 0a2.57 2.57 0 01-5.141 0m5.141 0h3.055m-8.196 0h-7.22m3.055 8.192a2.57 2.57 0 015.141 0m-5.141 0a2.57 2.57 0 005.141 0m-5.141 0H2.292m8.196 0h7.22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span>Filter</span>
            </button>
            <button
              type="button"
              className="focus-visible:ring-3 focus-visible:outline-hidden inline-flex select-none items-center justify-center gap-2 rounded-[10px] border border-gray-300 bg-transparent px-4 py-2.5 text-sm font-medium text-gray-700 shadow-theme-xs outline-none transition-all hover:bg-gray-50 hover:text-gray-800 focus-visible:ring-gray-300/50 active:translate-y-px disabled:pointer-events-none disabled:border-gray-200 disabled:bg-white disabled:text-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white dark:disabled:border-gray-800 dark:disabled:bg-gray-900 dark:disabled:text-gray-600"
            >
              <span>See all</span>
            </button>
          </div>
        </div>
        <div className="max-w-full overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-y border-gray-100 dark:border-gray-800">
              <tr>
                <th className="py-3 ps-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400 sm:ps-6">
                  Products
                </th>
                <th className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400">
                  Category
                </th>
                <th className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400">
                  Country
                </th>
                <th className="py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-400">
                  CR
                </th>
                <th className="py-3 pe-4 text-start text-xs font-medium text-gray-500 dark:text-gray-400 sm:pe-6">
                  Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {ANALYTICS_RECENT_ORDERS.map((order) => (
                <tr key={order.product}>
                  <td className={order.nameClass}>{order.product}</td>
                  <td className="py-3 text-start text-sm text-gray-500 dark:text-gray-400">
                    {order.category}
                  </td>
                  <td className="py-3 text-start text-sm text-gray-500 dark:text-gray-400">
                    <div className="size-5">
                      <img
                        src={flags[order.flagKey]}
                        className={order.imgClass}
                        alt={order.product}
                      />
                    </div>
                  </td>
                  <td className="py-3 text-start text-sm text-gray-500 dark:text-gray-400">
                    {order.cr}
                  </td>
                  <td className="py-3 pe-4 text-start text-sm font-medium text-green-600 dark:text-green-500 sm:pe-6">
                    {order.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
