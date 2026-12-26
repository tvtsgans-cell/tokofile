import Image from "next/image";

export default function Luckiescat() {
  return (
    <Image loading="eager" className="luckiescat" src="/luckiescat.png" alt="Luckiescat, maskot TOKOFILE, bersama dua temannya"
      width={1760} height={880} sizes="(max-width: 700px) 74vw, (max-width: 1400px) 37vw, 520px" />
  );
}
