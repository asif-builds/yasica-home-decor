// ---how it works data images----
import appointment from "../assets/appointment.webp";
import designNbudget from "../assets/designNbudget.webp";
import homeVisit from "../assets/homeVisit.webp";
import installation from "../assets/installation.webp";

// ---products data images----
import curtains from "../assets/curtains.webp";
import blinds from "../assets/blinds.webp";
import flooring from "../assets/flooring.webp";
import mattresses from "../assets/mattresses.webp";
import upholstery from "../assets/upholstery.webp";
import wallpapers from "../assets/wallapapers.webp";

// ---testimonial images----
import testimonial1 from "../assets/testimonial1.webp";
import testimonial2 from "../assets/testimonial2.webp";
import testimonial3 from "../assets/testimonial3.webp";

import gallery1 from "../assets/gallery1 (1).jpg";
import gallery2 from "../assets/gallery1 (2).jpg";
import gallery3 from "../assets/gallery1 (3).jpg";
import gallery4 from "../assets/gallery1 (4).jpg";
import gallery5 from "../assets/gallery1 (5).jpg";
import gallery6 from "../assets/gallery1 (6).jpg";
import gallery7 from "../assets/gallery1 (7).jpg";
import gallery8 from "../assets/gallery1 (8).jpg";
import gallery9 from "../assets/gallery1 (9).jpg";
import gallery10 from "../assets/gallery1 (10).jpg";
import gallery11 from "../assets/gallery1 (11).jpg";
import gallery12 from "../assets/gallery1 (12).jpg";
import gallery13 from "../assets/gallery1 (13).jpg";
import gallery14 from "../assets/gallery1 (14).jpg";
import gallery15 from "../assets/gallery1 (15).jpg";
import gallery16 from "../assets/gallery1 (16).jpg";

/* -------- gallery images -------- */

export const galleryImages = [
  { src: gallery1, title: "Living Room Curtains", category: "curtains" },
  { src: gallery2, title: "Bedroom Drapes", category: "curtains" },
  { src: gallery3, title: "Wooden Blinds", category: "blinds" },
  { src: gallery4, title: "Roller Blinds", category: "blinds" },
  { src: gallery5, title: "Sofa Upholstery", category: "upholstery" },
  { src: gallery6, title: "Chair Fabric", category: "upholstery" },
  { src: gallery7, title: "Floral Wallpaper", category: "wallpapers" },
  { src: gallery8, title: "Textured Wallpaper", category: "wallpapers" },
  { src: gallery9, title: "Hardwood Flooring", category: "floorings" },
  { src: gallery10, title: "Marble Flooring", category: "floorings" },
  { src: gallery11, title: "Spring Mattress", category: "mattresses" },
  { src: gallery12, title: "Memory Foam", category: "mattresses" },
  { src: gallery13, title: "Sheer Curtains", category: "curtains" },
  { src: gallery14, title: "Roman Blinds", category: "blinds" },
  { src: gallery15, title: "Velvet Upholstery", category: "upholstery" },
  { src: gallery16, title: "Luxury Mattress", category: "mattresses" },
];

// ---navbar links----
export const links = [
  "Home",
  "About Us",
  "Products",
  "Testimonials",
  "Gallery",
  "Contact Us",
];

// ---how it works data----
export const steps = [
  { number: "1", title: "Appointment", image: appointment },
  { number: "2", title: "Home Visit", image: homeVisit },
  { number: "3", title: "Design & Budget", image: designNbudget },
  { number: "4", title: "Installation", image: installation },
];

// ---products data----
export const cards = [
  {
    productName: "Curtains",
    slug: "curtains",
    Image: curtains,
  },
  {
    productName: "Blinds",
    slug: "blinds",
    Image: blinds,
  },
  {
    productName: "Upholstery",
    slug: "upholstery",
    Image: upholstery,
  },
  {
    productName: "Wallpapers",
    slug: "wallpapers",
    Image: wallpapers,
  },
  {
    productName: "Floorings",
    slug: "floorings",
    Image: flooring,
  },
  {
    productName: "Mattresses",
    slug: "mattresses",
    Image: mattresses,
  },
];

// ---testimonials data----

export const testimonials = [
  {
    number: "1",
    name: "Sayani",
    image: testimonial1,
    rating: 5,
    review:
      "We live in the UK and ordered a sofa for our new home in India as a gift for my parents. Neha handled every detail with incredible professionalism and care, making us feel like family rather than customers. The service felt truly corporate-level — seamless, transparent, and stress-free. Yasica Home Decor has set a new standard for customer service. Highly recommended!",
  },
  {
    number: "2",
    name: "Aditi",
    image: testimonial2,
    rating: 5,
    review:
      "It was a wonderful experience with Yasica Home Decor. The curtains delivery was apt and gave a wonderful touch to my home interiors. Also Neha who's owner is also a very sweet person, felt good choosing them.",
  },
  {
    number: "3",
    name: "subhasree",
    image: testimonial3,
    rating: 5,
    review:
      "Recently purchased few curtains, pillow covers and sofa cushion from Yasica and I had a really nice experience. They provided me with good variety and good quality products. I am more than happy with my purchase !",
  },
  {
    number: "5",
    name: "Ankita",
    image: testimonial3,
    rating: 5,
    review:
      "Such a hidden gem for home decor. I got channel curtains and the quality is premium. Their service is top notch. They delivered my products in the said time. Would definitely recommend this store.",
  },
  {
    number: "5",
    name: "Debjyoti",
    image: testimonial3,
    rating: 5,
    review:
      "Really nice experience to get the curtains of our home done by them..they were very well behaved, had lot of varieties in stock, very helpful in choosing the perfect curtains for home and ultimately delivered a fabulous finish..I will recommend their name for everyone choosing a well decorated home and wish Yasica Home Decor all the best.",
  },
];

// ---footer data----

export const products = [
  "Curtains",
  "Blinds",
  "Upholstery",
  "Wallpapers",
  "Floorings",
  "Mattresses",
];

// --- product page data ---
export const productData = {
  curtains: {
    title: "Curtains",
    description:
      "At Yasica Home Decor, we believe that every space tells a story of warmth, elegance, and personal style. Based in the heart of Kolkata, we bring you a carefully curated collection of premium curtains designed to transform your home or workspace into a haven of comfort and sophistication. From sheer fabrics that softly filter natural light to rich, luxurious drapes that add depth and character, our range is crafted to suit every interior style. We source only the finest textiles from India’s renowned hubs like Surat and Mumbai, along with select international designs, ensuring unmatched quality and durability. Each curtain is thoughtfully designed to balance aesthetics with functionality, giving your space a refined and timeless appeal.",

    images: [curtains, curtains, curtains, curtains],
  },

  blinds: {
    title: "Blinds",
    description:
      "Modern interiors demand solutions that are both stylish and practical, and our premium blinds deliver exactly that. At Yasica Home Decor, we offer a wide variety of blinds designed to enhance your space while giving you complete control over light and privacy. Whether you prefer sleek roller blinds, elegant Roman styles, or contemporary vertical designs, each option is crafted with precision and attention to detail. Our blinds are made using high-quality materials that ensure durability, smooth operation, and long-lasting performance. With a focus on minimal aesthetics and clean lines, they seamlessly integrate into modern homes and offices, adding a sophisticated touch without overwhelming the space.",

    images: [blinds, blinds, blinds, blinds],
  },

  upholstery: {
    title: "Upholstery",
    description:
      "Give your furniture a new life with our bespoke upholstery services that combine comfort, durability, and design excellence. At Yasica Home Decor, we specialize in transforming old and worn-out furniture into statement pieces that complement your interiors. From luxurious fabrics and rich textures to modern and minimal finishes, we offer a wide range of customization options tailored to your taste. Our skilled craftsmanship ensures every detail is handled with precision, delivering a finish that feels as good as it looks. Whether it’s a sofa, chair, or headboard, our upholstery solutions are designed to elevate both comfort and visual appeal, making your furniture truly stand out.",

    images: [upholstery, upholstery, upholstery, upholstery],
  },

  wallpapers: {
    title: "Wallpapers",
    description:
      "Redefine your walls with our exclusive collection of designer wallpapers that bring personality and elegance into any space. At Yasica Home Decor, we offer a diverse range of styles—from modern geometric patterns to timeless floral designs and luxurious textured finishes. Each wallpaper is selected to create a striking visual impact while maintaining a sense of harmony within your interiors. Easy to install and built to last, our wallpapers are perfect for both residential and commercial spaces. Whether you want to create a bold feature wall or a subtle backdrop, our collection helps you transform ordinary walls into captivating design elements.",

    images: [wallpapers, wallpapers, wallpapers, wallpapers],
  },

  floorings: {
    title: "Floorings",
    description:
      "The foundation of every beautiful space begins with the right flooring, and at Yasica Home Decor, we bring you solutions that combine durability with refined aesthetics. Our flooring options are designed to suit a wide range of interiors, from modern apartments to classic homes and commercial spaces. With a focus on quality materials and expert installation, we ensure a finish that not only looks stunning but also stands the test of time. Whether you prefer warm wooden tones, sleek modern finishes, or textured surfaces, our flooring solutions are crafted to enhance the overall ambiance of your space while offering long-lasting performance.",

    images: [flooring, flooring, flooring, flooring],
  },

  mattresses: {
    title: "Mattresses",
    description:
      "Experience true comfort with our premium range of mattresses designed to support restful sleep and overall well-being. At Yasica Home Decor, we understand that a good mattress is essential for a healthy lifestyle, which is why we offer products that combine advanced support technology with luxurious comfort. Our mattresses are crafted to provide optimal spinal alignment, pressure relief, and long-lasting durability. Whether you prefer soft cushioning or firm support, our collection caters to every preference, ensuring a personalized sleep experience. Designed with both comfort and quality in mind, our mattresses help you wake up refreshed and ready for the day.",

    images: [mattresses, mattresses, mattresses, mattresses],
  },
};
