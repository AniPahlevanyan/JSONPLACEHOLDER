//GET /todos
//GET /todos/1
//POST /todos
//PUT /todos/1
//PATCH /todos/1
//DELETE /todos/1



import{test, expect} from "@playwright/test";
import { array } from "node:stream/iter";
import { describe } from "node:test";
const BASE_URL = "https://jsonplaceholder.typicode.com/";
const todoId = 1;

test.describe("TODOS API", ()=>{

test("GET /todos", async({request})=>{
    const response = await request.get(`${BASE_URL}/todos`);

    expect( response.ok() ).toBeTruthy();
    expect( response.status() ).toBe(200);

    const data = await response.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBe(200);

    for(let obj of data){
        //  "userId": 1,
        // "id": 1,
        // "title": "delectus aut autem",
        // "completed": false
        expect(obj.userId).toBeDefined();
        expect(obj.id).toBeDefined();
        expect(obj.title).toBeDefined();
        expect(obj.completed).toBeDefined();

        expect(typeof obj.userId).toBe("number");
        expect(typeof obj.id).toBe("number");
        expect(typeof obj.title).toBe("string");
        expect(typeof obj.completed).toBe("boolean");

        expect(obj.userId).toBeGreaterThan(0);
        expect(obj.id).toBeGreaterThan(0);
        expect(obj.title.length).toBeGreaterThan(0);
        expect(obj.id).toBeLessThanOrEqual(200);


        let count = 0;
        //let flagUniqueId = true;
        for(let obj2 of data){
            //stugum em obj.id uniqueutyun@
            
            if(obj.id==obj2.id){
                count++;
            };
        };
        
        expect(count).toBe(1);
    };
    });


    test("GET /todos/1", async({request})=>{

        // "userId": 1,
        // "id": 1,
        //  "title": "delectus aut autem",
        //  "completed": false

        const response = await request.get(`${BASE_URL}/todos/${todoId}`);
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        const data = await response.json();
        expect(typeof data).toBe("object");
        expect(data).toBeDefined();

        expect(data.id).toBeDefined();
        expect(data.userId).toBeDefined();
        expect(data.title).toBeDefined();
        expect(data.completed).toBeDefined();

        expect(typeof data.id).toBe("number");
        expect(typeof data.userId).toBe("number");
        expect(typeof data.title).toBe("string");
        expect(typeof data.completed).toBe("boolean");

        expect(data.id).toBe(todoId);
        expect(data.userId).toBeGreaterThan(0);
        expect(data.title.length).toBeGreaterThan(0);

    });


    test("POST /todos", async({request})=>{
        let userId: number;
        let todoId = 1;
        await test.step("Get userId from user's list", async()=>{
            const response_users = await request.get(`${BASE_URL}/users`);
            expect(response_users.ok()).toBeTruthy();
            expect(response_users.status()).toBe(200);
            const data_users = await response_users.json();
            expect(Array.isArray(data_users)).toBe(true);
            expect(data_users.length).toBeGreaterThan(0);
            userId = data_users[0].id;
        });

        await test.step("Create New Todo", async()=>{
            
             const new_todos = {
            userId:userId,
            title:"NEW_TITLE",
            completed:false
            };
            const response = await request.post(`${BASE_URL}/todos`, {
            data: new_todos
        });
            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(201);
            const data = await response.json();
            expect(data.id).toBeDefined();
            expect(data.userId).toBe(new_todos.userId);
            expect(data.title).toBe(new_todos.title);
            expect(data.completed).toBe(new_todos.completed);
            console.log(data.id);
        });
        
    });

    test("PUT /todos/1", async({request})=>{
        let userId:number;
        await test.step("get userid from users", async()=>{
            const response_users = await request.get(`${BASE_URL}/users`);
            expect(response_users.ok()).toBeTruthy();
            expect(response_users.status()).toBe(200);
        
            const data_users = await response_users.json();
            expect( Array.isArray(data_users) ).toBe(true);
            expect(data_users.length).toBeGreaterThan(0);
            userId = data_users[1].id;
        });

        await test.step("Update todo", async()=>{
            const updated_todos = {
            userId:userId,
            title:"Updated Title",
            completed:false
            }
            const response = await request.put(`${BASE_URL}/todos/${todoId}`, {
            data:updated_todos
            });
            expect(response.ok()).toBeTruthy();
            expect(response.status()).toBe(200);
            const data = await response.json();
            expect(data.userId).toBe(updated_todos.userId);
            expect(data.title).toBe(updated_todos.title);
            expect(data.completed).toBe(updated_todos.completed);
            expect(data.id).toBe(todoId);
        });   
    });

    test("PATCH /todos/1", async({request})=>{
        const partialUpdate_todos = {
            title:"PARTIAL UPDATED TITLE"
        }
        const response = await request.patch(`${BASE_URL}/todos/${todoId}`, {
            data:partialUpdate_todos
        });
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        const data = await response.json();
        expect(data.id).toBe(todoId);
        expect(data.userId).toBeDefined();
        expect(data.title).toBe(partialUpdate_todos.title);
        expect(data.completed).toBeDefined();
    });

    test("DELETE /todos/1", async({request})=>{
        const response = await request.delete(`${BASE_URL}/todos/${todoId}`);
        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        const data = await response.json();
        console.log(data);
        expect(typeof data).toBe("object");
        expect(data.id).not.toBeDefined();
        expect(data.userId).not.toBeDefined();
        expect(data.title).not.toBeDefined();
        expect(data.completed).not.toBeDefined();
    });


});














