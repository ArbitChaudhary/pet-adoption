"use client";
import { useScrollToTop } from "@/hooks/use-scrollTo-Top";
import { IPet } from "../../_common/pet-types";
import PetsGrid from "./pets-grid";
import SearchSection from "./search";

interface SectionPetsListProps {
  pets: IPet[];
}

const SectionPetsList = ({ pets }: SectionPetsListProps) => {
  useScrollToTop();
  return (
    <div className="w-full px-3">
      <SearchSection />
      <PetsGrid pets={pets} />
    </div>
  );
};

export default SectionPetsList;
