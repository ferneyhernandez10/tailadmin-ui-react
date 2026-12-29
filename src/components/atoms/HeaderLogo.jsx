export function HeaderLogo({ logoDark, logo }) {
  return (
    <a className="xl:hidden">
      <img src={logoDark} alt="Logo" className="dark:hidden" />
      <img src={logo} alt="Logo" className="hidden dark:block" />
    </a>
  );
}
