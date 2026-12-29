const CELL_CLASS =
  "px-6 py-3 whitespace-nowrap first:pl-0 rtl:first:pr-0 rtl:first:pl-6";

export function RecentOrderRow({
  imageSrc,
  imageAlt,
  productName,
  variantsText,
  category,
  price,
  statusText,
  statusClassName,
  useColSpan = false,
}) {
  return (
    <tr>
      <td className={CELL_CLASS}>
        <div
          className={
            useColSpan ? "col-span-4 flex items-center" : "flex items-center"
          }
        >
          <div className="flex items-center gap-3">
            <div className="h-[50px] w-[50px] overflow-hidden rounded-md">
              <img src={imageSrc} alt={imageAlt} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-white/[90%]">
                {productName}
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {variantsText}
              </span>
            </div>
          </div>
        </div>
      </td>
      <td className={CELL_CLASS}>
        <div
          className={
            useColSpan ? "col-span-2 flex items-center" : "flex items-center"
          }
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">{category}</p>
        </div>
      </td>
      <td className={CELL_CLASS}>
        <div
          className={
            useColSpan ? "col-span-2 flex items-center" : "flex items-center"
          }
        >
          <p className="text-sm text-gray-500 dark:text-gray-400">{price}</p>
        </div>
      </td>
      <td className={CELL_CLASS}>
        <div
          className={
            useColSpan ? "col-span-2 flex items-center" : "flex items-center"
          }
        >
          <p className={statusClassName}>{statusText}</p>
        </div>
      </td>
    </tr>
  );
}
