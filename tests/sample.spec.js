const {test,expect} = require('@playwright/test')


test("First test",async function({page}){
    expect(12).toBe(12)
})

test("second test",async function({page}){
    expect(100).toBe(100)
})

test.skip("third test",async function({page}){
    expect(2.0).toBe(2.0)
})

test("fourht test",async function({page}){
    expect("Heera bete").toContain("Heera")
})

test("fifth test",async function({page}){
    expect("Ambar Kaliya".includes("Ambar")).toBeTruthy()
})