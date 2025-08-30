export interface SearchableGrade {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  price: string;
  uses: string[];
}

export const searchableGrades: SearchableGrade[] = [
  {
    id: 's2',
    name: 'Grade S2',
    imageUrl: 'https://picsum.photos/seed/s2/400/300',
    description: "A superior grade of abaca fiber, characterized by its fine texture, excellent luster, and very light cream color. It has high tensile strength.",
    price: "$3.50 - $4.00 USD",
    uses: ["High-quality pulp and paper", "Textiles", "Cordage", "Specialty crafts"],
  },
  {
    id: 'g',
    name: 'Grade G',
    imageUrl: 'https://picsum.photos/seed/g/400/300',
    description: "A good grade of abaca fiber, with a slightly coarser texture than s2. It has good strength and a light ivory to cream color.",
    price: "$2.80 - $3.20 USD",
    uses: ["Pulp for specialty papers", "Cordage and ropes", "Handicrafts", "Automotive components"],
  },
  {
    id: 's3',
    name: 'Grade S3',
    imageUrl: 'https://picsum.photos/seed/s3/400/300',
    description: "A standard grade of abaca fiber with decent strength but some discoloration and a coarser texture than higher grades.",
    price: "$2.40 - $2.80 USD",
    uses: ["General purpose ropes", "Twines", "Geotextiles", "Durable paper products"],
  },
  {
    id: 'm1',
    name: 'Grade M1',
    imageUrl: 'https://picsum.photos/seed/m1/400/300',
    description: "A lower grade of abaca fiber, typically darker in color and much coarser. It may contain more impurities.",
    price: "$1.80 - $2.10 USD",
    uses: ["Low-grade cordage", "Filling material", "Biodegradable plastics", "Composites"],
  },
];
