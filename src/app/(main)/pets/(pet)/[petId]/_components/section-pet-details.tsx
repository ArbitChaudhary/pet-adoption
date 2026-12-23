"use client";

import ImageBox from "./image-box";
import Details from "./details";
import { useRouter } from "next/navigation";
import { IPet } from "@/app/(main)/pets/(pets)/_common/pet-types";
import { useScrollToTop } from "@/hooks/use-scrollTo-Top";

interface SectionPetDetailsProps {
  petId: string;
  pet: IPet;
}

const SectionPetDetails = ({ petId, pet }: SectionPetDetailsProps) => {
  useScrollToTop();
  return (
    <>
      <div className="container px-4 md:px-2 py-8 md:py-12 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <ImageBox imageUrl={pet?.image} category={pet?.category as string} />
          <Details pet={pet as IPet} />
        </div>
      </div>
    </>
  );
};

export default SectionPetDetails;
