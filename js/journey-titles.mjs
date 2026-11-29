const leafName=value=>typeof value==='string'?value.split(/[\\/]/).at(-1).trim():'';
// Import archives in older notebooks also retain the original leaf filename.
// Only display names change: the editable journey and route names stay intact.
export function journeySourceFilename(trip){
  if(leafName(trip.sourceFilename))return leafName(trip.sourceFilename);
  for(const item of trip.items||[]){
    const archive=item.extra?._sourceArchive||item.extra?.sourceArchive;
    const filename=leafName(archive?.filename).replace(/(\.(?:kml|geojson|json))\.zip$/i,'$1');
    if(filename)return filename;
  }
  return '';
}
export function journeyDisplayTitle(trip){
  const title=typeof trip.videoTitle==='string'?trip.videoTitle.trim():'';
  return title||journeySourceFilename(trip)||trip.name||'';
}
