export const wrap = "mx-auto max-w-6xl px-4 sm:px-6";
export const H2 = ({ children, text }) => <><h2 className="max-w-3xl text-balance text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-heading sm:text-4xl sm:leading-[1.12] lg:text-[2.75rem] lg:leading-[1.1]">{children}</h2>{text && <p className="mt-3 max-w-xl text-base leading-7 text-body">{text}</p>}</>;
export const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;
