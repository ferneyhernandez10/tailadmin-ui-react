export function NotificationDropdown({
  notifying,
  setNotifying,
  notificationOpen,
  setNotificationOpen,
  setDropdownOpen,
  notifications,
}) {
  const handleToggle = () => {
    setNotificationOpen((previous) => !previous);
    setDropdownOpen(false);
    setNotifying(false);
  };
  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Notifications"
        className="hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
      >
        {notifying && (
          <span className="z-1 absolute right-0 top-0.5 flex h-2 w-2 rounded-full bg-orange-400 rtl:left-0 rtl:right-auto">
            <span className="-z-1 absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
          </span>
        )}
        <svg
          className="fill-current"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.75 2.29248C10.75 1.87827 10.4143 1.54248 10 1.54248C9.58583 1.54248 9.25004 1.87827 9.25004 2.29248V2.83613C6.08266 3.20733 3.62504 5.9004 3.62504 9.16748V14.4591H3.33337C2.91916 14.4591 2.58337 14.7949 2.58337 15.2091C2.58337 15.6234 2.91916 15.9591 3.33337 15.9591H4.37504H15.625H16.6667C17.0809 15.9591 17.4167 15.6234 17.4167 15.2091C17.4167 14.7949 17.0809 14.4591 16.6667 14.4591H16.375V9.16748C16.375 5.9004 13.9174 3.20733 10.75 2.83613V2.29248ZM14.875 14.4591V9.16748C14.875 6.47509 12.6924 4.29248 10 4.29248C7.30765 4.29248 5.12504 6.47509 5.12504 9.16748V14.4591H14.875ZM8.00004 17.7085C8.00004 18.1228 8.33583 18.4585 8.75004 18.4585H11.25C11.6643 18.4585 12 18.1228 12 17.7085C12 17.2943 11.6643 16.9585 11.25 16.9585H8.75004C8.33583 16.9585 8.00004 17.2943 8.00004 17.7085Z"
          ></path>
        </svg>
      </button>

      {notificationOpen && (
        <div className="absolute bottom-[-497px] left-[-60px] right-[-246px] top-[44px] mt-[17px] flex h-[480px] w-[350px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-lg dark:border-gray-800 dark:bg-gray-dark sm:w-[361px] md:right-[-257px] xl:left-auto xl:right-0">
          <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
            <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Notification
            </h5>
            <button
              type="button"
              onClick={() => setNotificationOpen(false)}
              aria-label="Close notifications"
              className="text-gray-500 dark:text-gray-400"
            >
              <svg
                className="fill-current"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.21967 7.28131C5.92678 6.98841 5.92678 6.51354 6.21967 6.22065C6.51256 5.92775 6.98744 5.92775 7.28033 6.22065L11.999 10.9393L16.7176 6.22078C17.0105 5.92789 17.4854 5.92788 17.7782 6.22078C18.0711 6.51367 18.0711 6.98855 17.7782 7.28144L13.0597 12L17.7782 16.7186C18.0711 17.0115 18.0711 17.4863 17.7782 17.7792C17.4854 18.0721 17.0105 18.0721 16.7176 17.7792L11.999 13.0607L7.28033 17.7794C6.98744 18.0722 6.51256 18.0722 6.21967 17.7794C5.92678 17.4865 5.92678 17.0116 6.21967 16.7187L10.9384 12L6.21967 7.28131Z"
                ></path>
              </svg>
            </button>
          </div>
          <ul className="custom-scrollbar flex h-auto flex-col overflow-y-auto overflow-x-hidden">
            {notifications.map((notification) => (
              <li key={notification.id}>
                <a className="flex w-[329.8px] gap-3 rounded-lg border-b border-gray-100 p-3 px-[18px] py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/[5%]">
                  <span className="z-1 relative block h-10 w-full max-w-10 rounded-full">
                    <img
                      src={notification.avatar}
                      alt={notification.user}
                      className="overflow-hidden rounded-full"
                    />
                    <span
                      className={`absolute bottom-0 right-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900 rtl:left-0 rtl:right-auto ${
                        notification.status === "error"
                          ? "bg-error-500"
                          : "bg-success-500"
                      }`}
                    ></span>
                  </span>
                  <span className="block">
                    <span className="mb-1.5 block text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-gray-800 dark:text-white/90">
                        {notification.user}{" "}
                      </span>
                      {notification.message}{" "}
                      <span className="font-medium text-gray-800 dark:text-white/90">
                        {notification.project}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{notification.category}</span>
                      <span className="h-1 w-1 rounded-full bg-gray-400"></span>
                      <span>{notification.time}</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="shadow-xs mt-3 flex justify-center rounded-lg border border-gray-300 bg-white p-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[3%] dark:hover:text-gray-200"
          >
            View All Notifications
          </a>
        </div>
      )}
    </div>
  );
}
