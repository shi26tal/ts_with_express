import type { Request, Response } from "express";
import type { Pet } from "../data/pets";
import { pets } from "../data/pets";

type PetQueryParams = {
    species?: string
    adopted?: 'true' | 'false'
    minAge?: string
    maxAge?: string
}

//query parameter
//Request<P=core.Params({}), ResBody=unknow, ReqBody=http method{},ReqQuery= {species?:string}>

export const getPets = (
    req: Request<{}, unknown, {}, PetQueryParams>,
    res: Response<Pet[]>,
  ): void => {
    const { species,adopted ,minAge,maxAge} = req.query;
    
    let filteredPets: Pet[] = pets;

    //string parameter
    if (species) {
      filteredPets = filteredPets.filter((pet: Pet): boolean => 
        pet.species.toLowerCase() === species.toLowerCase()
      )
    }
    //boolean
    if (adopted) {
      filteredPets = filteredPets.filter((pet: Pet): boolean => 
        pet.adopted === JSON.parse(adopted)
      ) 
    }

    //number
     if (maxAge) {
      filteredPets = filteredPets.filter((pet: Pet): boolean => 
        pet.age <= JSON.parse(maxAge) 
      // (1,2,3,4,5) <= 5
      ) 
    }

    if (minAge) {
      filteredPets = filteredPets.filter((pet: Pet): boolean => 
        pet.age >= JSON.parse(minAge)
      // (5,6,7,8,9) >= 5
      ) 
    }

    res.json(filteredPets);
  }


export const getPetById = (
    req: Request<{ id: string }>, 
    res: Response
): void => {
  const { id } = req.params;
  const pet: Pet | undefined = pets.find(
    (pet: Pet): boolean => pet.id.toString() === id,
  );

  if (pet) {
    res.status(200).json(pet);
  } else {
    res.status(404).json({ message: "no pets found" });
  }
}