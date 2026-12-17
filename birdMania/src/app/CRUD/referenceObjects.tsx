type Species = { title: string, description: string, photo: string | null}
type Observation = { id: string, title: string, description: string,  creatorId : any|null, photo: string | null, speciesId: string |null, reviews : boolean[]}
type MarkerData = { id: string, latitude: number, longitude: number, observation: Observation |null}
export {Species, Observation, MarkerData}