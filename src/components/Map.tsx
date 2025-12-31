interface MapProps {
  location?: string;
}

export const Map = ({ 
  location = "No. 577 first floor, 11th Main Rd, 5th Block, Jayanagar, Bengaluru, Karnataka 560041"
}: MapProps) => {
  // Encode the location for the Google Maps embed URL
  const encodedLocation = encodeURIComponent(location);
  
  // Use the proper Google Maps embed URL format
  const embedUrl = `https://www.google.com/maps?q=${encodedLocation}&output=embed`;
  
  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-primary-foreground/20">
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Phemesoft Location"
      />
    </div>
  );
};
