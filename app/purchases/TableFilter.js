"use client";
// ตัวกรองโต๊ะ — client component เล็ก ๆ เพราะต้องจับ onChange
// เปลี่ยนค่าแล้ว navigate ไป /purchases?table=N (หรือ /purchases ถ้าเลือก "ทุกโต๊ะ")

import { useRouter } from "next/navigation";

const TABLE_NUMBERS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function TableFilter({ selected }) {
  const router = useRouter();

  function handleChange(e) {
    const value = e.target.value;
    router.push(value ? `/purchases?table=${value}` : "/purchases");
  }

  return (
    <select className="select" value={selected || ""} onChange={handleChange}>
      <option value="">ทุกโต๊ะ</option>
      {TABLE_NUMBERS.map((n) => (
        <option key={n} value={n}>โต๊ะ {n}</option>
      ))}
    </select>
  );
}
