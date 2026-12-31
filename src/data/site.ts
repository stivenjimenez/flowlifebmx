export interface NavLink {
	href: string;
	label: string;
}

export const navLinks: NavLink[] = [
	{ href: "#profe", label: "Profe" },
	// { href: "#agenda", label: "Agenda" },
	// { href: "#riders", label: "Riders" },
	{ href: "#precios", label: "Precios" },
	{ href: "#contacto", label: "Reservar clase" },
	{ href: "#spots", label: "Spots" },
	// { href: "#podcast", label: "Podcast" },
	{ href: "#galeria", label: "Galería" },
];

// Número internacional sin + ni espacios.
export const whatsappNumber = "573216477575";
export const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "";

export const instagramUrl = "https://www.instagram.com/flowlifebm/";
export const youtubeUrl = "https://www.youtube.com/@Flowlifebm";
export const facebookUrl = "https://www.facebook.com/flowlifebmx";

export const socialLinks = [
	{
		href: instagramUrl,
		label: "Instagram — Flow Life BMX",
	},
	// { href: "#", label: "TikTok — @flowlife.bmx" },
	{
		href: youtubeUrl,
		label: "YouTube — Flow Life BMX",
	},
	{ href: facebookUrl, label: "Facebook — Flow Life BMX" },
	// { href: "mailto:hola@flowlife.bmx", label: "hola@flowlife.bmx" },
];

// SEO: datos del negocio, usados en <head>, Open Graph y JSON-LD.
export const siteUrl = "https://www.flowlifebmx.com";
export const siteName = "Flow Life BMX";
export const ciudad = "Medellín";
export const profe = {
	nombre: "Sebastián Gómez",
	instagram: "sebasgoomez",
	profesiones: ["Psicólogo", "Profesor de BMX freestyle", "Rider de BMX"],
};
export const seo = {
	title: "Clases de BMX Freestyle en Medellín | Flow Life BMX",
	description:
		"Aprende BMX freestyle en Medellín con Sebastián Gómez, rider con 20 años de experiencia. Consulta precios, elige una clase individual o grupal y reserva.",
	ogImage: "/og-image.jpg",
	ogImageAlt: "Flow Life BMX: clases de BMX freestyle en Medellín",
};
