import { useContext, useState } from "react";
import { LocaleContext } from "./context/LocaleContext";

const navbar = [{ id: "Deteksi", en: "Detection" }];
const Navbar = ({ toggleLocale }) => {
  const [isId, setIsId] = useState(true);
  const locale = useContext(LocaleContext);
  const handleClick = (e) => {
    e.preventDefault();
    toggleLocale();
    setIsId((prev) => !prev);
  };
  return (
    <nav className="mx-auto text-center cursor-pointer text-[#E22867] py-6 flex justify-between">
      <h1 className="font-bold">Karies</h1>
      <ul>
        {navbar.map((nav, i) => (
          <li key={i} className="border-b-2 inline p-2 font-bold">
            {locale === "id" ? nav.id : nav.en}
          </li>
        ))}
      </ul>
      <button
        onClick={handleClick}
        className="cursor-pointer flex items-center gap-3 border-2 border-[#E22867] rounded-xl px-1 py-0.5"
      >
        {isId ? (
          <>
            <p className="bg-[#E22867] rounded-full p-1 text-white text-xs">
              ID
            </p>{" "}
            <p className="text-xs">EN</p>
          </>
        ) : (
          <>
            <p className="text-xs">ID</p>{" "}
            <p className="bg-[#E22867] rounded-full p-1 text-white text-xs">
              EN
            </p>
          </>
        )}
      </button>
    </nav>
  );
};

export default Navbar;
