import api from "./api"

const RESOURCE = '/clients'

export const clientService = {
    all(){
        return api.get(RESOURCE)
    },

    create(request) {
        return api.post(RESOURCE, request)
    },

    find(id){
        return api.get(`${RESOURCE}/${id}`)
    },

    update(request){
        return api.put(RESOURCE, request)
    },

    delete(id){
        return api.delete(`${RESOURCE}/${id}`)
    },
}