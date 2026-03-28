import api from "./api"

const RESOURCE = '/user'

export const userService = {
    all(){
        return api.get(RESOURCE)
    },

    create(request) {
        return api.post(RESOURCE, request)
    },

    find(id){
        return api.get(`${RESOURCE}/${id}`)
    },

    update(id, request){
        return api.put(`${RESOURCE}/${id}`, request)
    },

    delete(id){
        return api.delete(`${RESOURCE}/${id}`)
    },
}