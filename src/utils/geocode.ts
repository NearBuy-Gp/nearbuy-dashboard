export const getAddressFromLatLng = async (
  lat: number,
  lng: number
): Promise<string> => {
  const geocoder = new window.google.maps.Geocoder();

  return new Promise((resolve) => {
    geocoder.geocode(
      { location: { lat, lng } },
      (results, status) => {
        if (status === "OK" && results?.length) {
          resolve(results[0].formatted_address);
        } else {
          resolve("");
        }
      }
    );
  });
};
