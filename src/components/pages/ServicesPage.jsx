import React, { useState } from "react";
import {
  Shirt,
  Sparkles,
  Scissors,
  Clock,
  WashingMachine,
  SprayCan,
  Briefcase,
  Feather,
  Umbrella,
  Plus,
  Bath,
  Coffee,
  Star,
  Flower2,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Dry Cleaning",
    description: "Expert care for suits and delicate fabrics using eco-friendly solvents.",
    price: "From 6 QAR",
    category: "Dry Cleaning",
    image: "https://lundary.vercel.app/home/dryCleaning.jpg",
    icon: <Shirt className="w-5 h-5 text-blue-700" />,
  },
  {
    id: 2,
    title: "Executive Pressing",
    description: "Crisp finishes for business attire with precision steam technology.",
    price: "From 3 QAR",
    category: "Pressing",
    image: "https://lundary.vercel.app/home/exectivePressing.jpg",
    icon: <Shirt className="w-5 h-5 text-blue-700" />,
  },
  {
    id: 3,
    title: "Couture Care",
    description: "Hand-cleaning for designer garments and delicate fabrics.",
    price: "From 7 QAR",
    category: "Specialty",
    image: "https://lundary.vercel.app/home/care.jpg",
    icon: <Scissors className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 4,
    title: "Bisht Restoration",
    description: "Traditional cleaning and pressing for Qatari formal wear",
    price: "From 10 QAR",
    category: "Express",
    image: "https://lundary.vercel.app/home/resturation.jpg",
    icon: <Clock className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 5,
    title: "Express Service",
    description: "3-hour turnaround for urgent garment needs",
    price: "From 5 QAR",
    category: "Traditional",
    image: "https://lundary.vercel.app/home/sehedulePickup.jpg",
    icon: <WashingMachine className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 6,
    title: "Fragrance Infusion",
    description: "Luxury scent options for your garments",
    price: "From 4 QAR",
    category: "Pressing",
    image: "https://lundary.vercel.app/home/fragrance.jpg",
    icon: <SprayCan className="w-5 h-5 text-yellow-500" />,

  },
  {
    id: 7,
    title: "Dishdasha",
    description: "Professional care for men's traditional Qatari garment",
    price: "From 8 QAR",
    category: "Add-On",
    image: "https://lundary.vercel.app/services/dishdasha.webp",
    icon: <Shirt className="w-5 h-5 text-blue-700" />,
  },
  {
    id: 8,
    title: "Child Dishdasha",
    description: "Specialized care for children's traditional garments",
    price: "From 12 QAR",
    category: "Specialty",
    image: "https://lundary.vercel.app/services/child_dishdasha.jpg",
    icon: <Feather className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 9,
    title: "Leather Care",
    description: "Restoration and conditioning for leather garments.",
    price: "From 20 QAR",
    category: "Specialty",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
    icon: <Briefcase className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 10,
    title: "Carpet Cleaning",
    description: "Deep cleaning and deodorizing for fine carpets.",
    price: "From 25 QAR",
    category: "Traditional",
    image: "https://eu-images.contentstack.com/v3/assets/blte6b9e99033a702bd/bltafb409abd503b1c0/67c00a01701ff6f68a6ad451/Carpet_Clean_3.jpg?width=954&height=636&format=jpg&quality=80",
    icon: <Bath className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 11,
    title: "Curtain Cleaning",
    description: "Delicate fabric care with soft drying for home drapes.",
    price: "From 15 QAR",
    category: "Dry Cleaning",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    icon: <Umbrella className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 12,
    title: "Duvet & Bedding",
    description: "Sanitized and fluffed for luxurious comfort.",
    price: "From 18 QAR",
    category: "Traditional",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    icon: <Feather className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 13,
    title: "Wedding Dress Care",
    description: "Expert hand treatment for bridal wear and embellishments.",
    price: "From 30 QAR",
    category: "Specialty",
    image: "https://www.drycleanerstogo.com/wp-content/uploads/2018/09/For-Wedding-Dress-Dry-Cleaning-Orange-County-Seek-Out-The-Best.jpg",
    icon: <Star className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 14,
    title: "Silk Garment Care",
    description: "Gentle dry process for premium silk and satin.",
    price: "From 9 QAR",
    category: "Specialty",
    image: "https://www.jayley.com/blog/wp-content/uploads/2022/09/GettyImages-1178537453-700x467.jpg",
    icon: <Flower2 className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 15,
    title: "Suit Refresh",
    description: "Quick clean and steam press for your daily suits.",
    price: "From 8 QAR",
    category: "Pressing",
    image: "https://tailorbros.com/wp-content/uploads/2023/10/bespoke-suit-refresh-your-wardrobe-with-a-custom-suit-3314.jpg",
    icon: <Shirt className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 16,
    title: "Business Laundry",
    description: "Weekly service plan for business uniforms.",
    price: "From 10 QAR",
    category: "Dry Cleaning",
    image: "https://cdn.prod.website-files.com/637d6390b70424b49c14ff1e/685dcb2fe64a7e679dab1939_how-to-start-a-laundry-service-HERO.webp",
    icon: <Briefcase className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 17,
    title: "Quick Steam",
    description: "Fast steam service to remove wrinkles instantly.",
    price: "From 5 QAR",
    category: "Express",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpqCrRz2AaWVnw2ndE2pBE1Lc4wpKpjEwZuw&s",
    icon: <Wind className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 18,
    title: "Laundry Subscription",
    description: "Weekly pickup & delivery with premium washing.",
    price: "From 40 QAR/month",
    category: "Add-On",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyov03CENaPiBsWphODKp6p7cGi4nSYhTVWQ&s",
    icon: <Sparkles className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 19,
    title: "Sportswear Clean",
    description: "Deep cleaning for activewear with antibacterial treatment.",
    price: "From 6 QAR",
    category: "Express",
    image: "https://i0.wp.com/womensbest.blog/wp-content/uploads/2021/02/1.2_Image-2.jpg?resize=570%2C380&ssl=1",
    icon: <Wind className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 20,
    title: "Baby Clothing Care",
    description: "Soft cleaning with hypoallergenic solutions.",
    price: "From 5 QAR",
    category: "Specialty",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7zh5_ufA80c_t_15-tqbYioshuOZx0sLigQ&s",
    icon: <Flower2 className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 21,
    title: "Table Linen Care",
    description: "Brightening treatment for table linens & napkins.",
    price: "From 6 QAR",
    category: "Traditional",
    image: "https://speedqueen.com/wp-content/uploads/2019/03/holiday-linen-care-hero.jpg",
    icon: <Coffee className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 22,
    title: "Towel Refresh",
    description: "Softening and sanitization for all towel types.",
    price: "From 7 QAR",
    category: "Traditional",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVHFo_pdWRQMRLSrcLBO1JDyMq0OmYBiKGMA&s",
    icon: <Bath className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 23,
    title: "Outdoor Wear Care",
    description: "Waterproofing and cleaning for jackets & coats.",
    price: "From 12 QAR",
    category: "Dry Cleaning",
    image: "https://brav-cms.imgix.net/lundhags/6af67d493d682660530f5b3d198d6e6d93cb3988-2953x1969.jpg?auto=format&fit=max&w=3840&q=75",
    icon: <Umbrella className="w-5 h-5 text-yellow-500" />,
  },
  {
    id: 24,
    title: "Luxury Bedding Spa",
    description: "Complete restoration of fine linens & blankets.",
    price: "From 30 QAR",
    category: "Specialty",
    image: "https://cdn11.bigcommerce.com/s-9ese1/products/27172/images/168359/Annabelle-Spa-Comforter-Set-193842158630_image1__41243.1745881175.1280.1280.jpg",
    icon: <Feather className="w-5 h-5 text-yellow-500" />,
  },
];

const categories = ["All", "Dry Cleaning", "Pressing", "Specialty", "Traditional", "Express", "Add-On"];

function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffdf9] to-[#f8f5f0] py-16 px-6 lg:px-20">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold text-gray-800">Our Services</h2>
        <div className="flex justify-center items-center mt-2">
          <div className="w-10 border-t-2 border-yellow-600"></div>
          <span className="mx-3 text-sm text-yellow-600 tracking-widest">
            LUXURY GARMENT CARE
          </span>
          <div className="w-10 border-t-2 border-yellow-600"></div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-black text-white"
                : "bg-white text-gray-800 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col justify-between"
          >
            {/* Image Section with hover scale */}
            <div className="relative overflow-hidden group">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-52 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
                {service.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-sm text-yellow-600 font-medium">
                    {service.price}
                  </p>
                </div>
                <p className="text-gray-600 text-sm mt-2">
                  {service.description}
                </p>
              </div>

              {/* Button aligned at bottom */}
              <Link to="/booknow">
                <button className="mt-4 w-full flex justify-center items-center gap-2 bg-yellow-500 text-black font-medium py-2 rounded-xl hover:bg-black transition hover:text-yellow-500">
                  Order <Plus className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesPage;
