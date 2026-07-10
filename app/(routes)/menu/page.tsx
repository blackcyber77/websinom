import MenuGrid from "@/components/sections/MenuGrid";

export default function MenuPage() {
  return (
    <>
      {/* Optional: Tambahkan spacer top karena navbar fixed */}
      <div className="h-20 bg-neutral-50"></div>
      
      <MenuGrid />
    </>
  );
}
