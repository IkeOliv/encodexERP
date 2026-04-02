import api from "./api"

const RESOURCE = '/contact'

export const contactService = {
    all(idCliente){
        return api.get(`${RESOURCE}/client/${idCliente}`)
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