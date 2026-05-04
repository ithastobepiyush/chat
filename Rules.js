const rules = [
    {
        keywords: ["product", "products", "service", "services", "offerings"],
        response: "We offer comprehensive marketing services including SEO, Social Media Management, Content Creation, and Digital Advertising."
    },
    {
        keywords: ["price", "pricing", "cost", "fee", "packages", "quote", "much"],
        response: "Our basic marketing packages start at $499/month. We also offer custom pricing based on your specific business needs."
    },
    {
        keywords: ["offer", "offers", "discount", "discounts", "sale", "promo"],
        response: "Currently, we have a 20% discount on all our annual plans! Let us know if you'd like to apply this to a package."
    },
    {
        keywords: ["contact", "support", "help", "email", "phone", "reach", "location"],
        response: "You can reach our team at hello@marketingagency.com or call us at +1 (800) 123-4567. We're available Mon-Fri, 9am-5pm EST."
    },
    {
        keywords: ["hi", "hello", "hey", "greetings"],
        response: "Hello! How can I help you with our marketing services today?"
    }
];

export default rules