import { RecentOrderRow } from "../molecules/RecentOrderRow";

export function RecentOrdersTable({
  product01,
  product02,
  product03,
  product04,
  product05,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[3%] sm:px-6">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/[90%]">
            Recent Orders
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <button className="shadow-xs inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[3%] dark:hover:text-gray-200">
            <svg
              className="fill-white stroke-current dark:fill-gray-800"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.29004 5.90393H17.7067"
                stroke=""
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M17.7075 14.0961H2.29085"
                stroke=""
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M12.0826 3.33331C13.5024 3.33331 14.6534 4.48431 14.6534 5.90414C14.6534 7.32398 13.5024 8.47498 12.0826 8.47498C10.6627 8.47498 9.51172 7.32398 9.51172 5.90415C9.51172 4.48432 10.6627 3.33331 12.0826 3.33331Z"
                strokeWidth="1.5"
              ></path>
              <path
                d="M7.91745 11.525C6.49762 11.525 5.34662 12.676 5.34662 14.0959C5.34661 15.5157 6.49762 16.6667 7.91745 16.6667C9.33728 16.6667 10.4883 15.5157 10.4883 14.0959C10.4883 12.676 9.33728 11.525 7.91745 11.525Z"
                strokeWidth="1.5"
              ></path>
            </svg>

            <span>Filter</span>
          </button>
          <button className="shadow-xs inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[3%] dark:hover:text-gray-200">
            See all
          </button>
        </div>
      </div>
      <div className="custom-scrollbar max-w-full overflow-x-auto">
        <table className="min-w-full">
          <thead className="border-y border-gray-100 dark:border-gray-800">
            <tr>
              <th className="whitespace-nowrap px-6 py-3 first:pl-0 rtl:first:pl-6 rtl:first:pr-0">
                <div className="flex items-center">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Products
                  </p>
                </div>
              </th>
              <th className="whitespace-nowrap px-6 py-3">
                <div className="flex items-center">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Category
                  </p>
                </div>
              </th>
              <th className="whitespace-nowrap px-6 py-3">
                <div className="flex items-center">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Price
                  </p>
                </div>
              </th>
              <th className="whitespace-nowrap px-6 py-3">
                <div className="flex items-center">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    Status
                  </p>
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 py-3 dark:divide-gray-800">
            <RecentOrderRow
              imageSrc={product01}
              imageAlt="Product 1"
              productName="Macbook pro 13”"
              variantsText="2 Variants"
              category="Laptop"
              price="$2399.00"
              statusText="Delivered"
              statusClassName="bg-success-50 text-xs text-success-600 dark:bg-success-500/[15%] dark:text-success-500 rounded-full px-2 py-0.5 font-medium"
            />

            <RecentOrderRow
              useColSpan
              imageSrc={product02}
              imageAlt="Product 2"
              productName="Apple Watch Ultra"
              variantsText="1 Variant"
              category="Watch"
              price="$879.00"
              statusText="Pending"
              statusClassName="bg-warning-50 text-xs text-warning-600 dark:bg-warning-500/[15%] rounded-full px-2 py-0.5 font-medium dark:text-orange-400"
            />

            <RecentOrderRow
              useColSpan
              imageSrc={product03}
              imageAlt="Product 3"
              productName="iPhone 15 Pro Max"
              variantsText="2 Variants"
              category="SmartPhone"
              price="$1869.00"
              statusText="Delivered"
              statusClassName="bg-success-50 text-xs text-success-600 dark:bg-success-500/[15%] dark:text-success-500 rounded-full px-2 py-0.5 font-medium"
            />

            <RecentOrderRow
              useColSpan
              imageSrc={product04}
              imageAlt="Product 04"
              productName="iPad Pro 3rd Gen"
              variantsText="2 Variants"
              category="Electronics"
              price="$1699.00"
              statusText="Canceled"
              statusClassName="bg-error-50 text-xs text-error-600 dark:bg-error-500/[15%] dark:text-error-500 rounded-full px-2 py-0.5 font-medium"
            />

            <RecentOrderRow
              useColSpan
              imageSrc={product05}
              imageAlt="Product 05"
              productName="Airpods Pro 2nd Gen"
              variantsText="1 Variant"
              category="Accessories"
              price="$240.00"
              statusText="Delivered"
              statusClassName="bg-success-50 text-xs text-success-700 dark:bg-success-500/[15%] dark:text-success-500 rounded-full px-2 py-0.5 font-medium"
            />
          </tbody>
        </table>
      </div>
    </div>
  );
}
