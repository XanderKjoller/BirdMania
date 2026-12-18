type Species = { title: string, description: string, photo: string | null}
type Observation = { id: string, title: string, description: string,  creatorId : any|null, creatorEmail: any|null, photo: string | null, speciesId: string |null, uploadDate: number}
type MarkerData = { id: string, latitude: number, longitude: number, observation: Observation |null}
type Admin = {userId: string}
type ContextValue = {adminStatus: boolean, userId: string | null, userEmail: string | null}

export {Species, Observation, MarkerData, ContextValue, Admin}