//Importation
import Image from "next/image";
import { Introduction } from "@/components/section/introduction";
import { Prestation } from "@/components/section/prestation";
import { BandeauTechnologie } from "@/components/section/bandeauTechnologie";

export default function Home() {
  return (
    <>
      <Introduction/>
      <BandeauTechnologie/>
    </>
  );
}
