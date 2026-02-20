
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: 'Diego Gonzalez',
    count: 0,
  }),
  actions: {
    sumar(){ this.count++ },
    reset(){ this.count = 0 },
  },
})
