import {test,expect} from '@playwright/test'
import { faker } from '@faker-js/faker'
import { fakerEN_IN } from '@faker-js/faker'

test('test faker data', async ({page}) => {

    for(let i=0;i<100;i++){
        // console.log(faker.person.firstName())
        // console.log(faker.person.lastName())
        // console.log(faker.phone.number())
        // console.log(faker.internet.email())
        console.log(fakerEN_IN.location.state())
        //console.log(fakerEN_IN.location.city())
    }  
})