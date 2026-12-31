type Size = { size?: number };

const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Phone = ({ size = 20 }: Size) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 3.5 9.4 4l1.2 4.2-2 1.7a13 13 0 0 0 5.5 5.5l1.7-2 4.2 1.2.5 2.8c.2 1.4-.8 2.6-2.2 2.6C10.4 20 4 13.6 4 5.7 4 4.3 5.2 3.3 6.6 3.5Z" /></svg>;
export const Lens = () => <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" style={{ flex: "none" }}><g fill="none" stroke="var(--slate)" strokeWidth="1.6" strokeLinecap="round"><circle cx="7" cy="7" r="4.75" /><path d="M10.6 10.6 14.5 14.5" /></g></svg>;
export const Tick = ({ size = 22 }: Size) => <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true" style={{ flex: "none", color: "var(--c-pop)" }}><path {...line} strokeWidth="3.2" d="M5 13.5l5.5 5.5L21 7.5" /></svg>;
export const Chevron = ({ back = false }: { back?: boolean }) => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...line} strokeWidth="2.2" d={back ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} /></svg>;
export const Down = () => <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true"><path {...line} strokeWidth="2.6" d="M2 2l6 6 6-6" /></svg>;
export const Cross = () => <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path {...line} strokeWidth="2.4" d="M4 4l12 12M16 4 4 16" /></svg>;
export const Burger = ({ open }: { open: boolean }) => <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path {...line} strokeWidth="2.2" d={open ? "M5 5l14 14M19 5 5 19" : "M3 8h18M3 16h18"} /></svg>;
export const Play = ({ on }: { on: boolean }) => <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" d={on ? "M4 2h3.6v14H4zM10.4 2H14v14h-3.6z" : "M4.5 1.8 15.5 9 4.5 16.2z"} /></svg>;
