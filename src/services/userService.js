import api from "./api"

const RESOURCE = '/user'

export const userService = {
    all(){
        return api.get(RESOURCE)
    },

    create(request) {
        return api.post(RESOURCE, request)
    },

    find(uuid){
        return api.get(`${RESOURCE}/${uuid}`)
    },

    update( request){
        return api.put(RESOURCE, request)
    },

    delete(uuid){
        return api.delete(`${RESOURCE}/${uuid}`)
    },
}