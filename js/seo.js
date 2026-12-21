const teroOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TERO",
  url: "https://tero.pt/",
  email: "terorestauracao@outlook.com",
  telephone: "+351932102709",
  areaServed: [
    { "@type": "City", name: "Aveiro" },
    { "@type": "City", name: "Ílhavo" }
  ]
};

const organizationSchema = document.createElement("script");
organizationSchema.type = "application/ld+json";
organizationSchema.textContent = JSON.stringify(teroOrganization);
document.head.append(organizationSchema);

if (window.location.pathname.endsWith("/catalogo.html")) {
  const productList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Proposta de refeições TERO — a validar pelo grupo",
    itemListElement: window.teroProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Proposta a validar: ${product.name}`
    }))
  };
  const productListSchema = document.createElement("script");
  productListSchema.type = "application/ld+json";
  productListSchema.textContent = JSON.stringify(productList);
  document.head.append(productListSchema);
}
