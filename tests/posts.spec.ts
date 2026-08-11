import { test, expect } from '@playwright/test';
const BASE_URL = "https://jsonplaceholder.typicode.com";


test.describe("POSTS API Testing", ()=>{
  test("GET	/posts", async({request})=>{
  const responce = await request.get(`${BASE_URL}/posts`);


  expect( responce.ok() ).toBe(true);
  expect( responce.status() ).toBe(200);
  const data = await responce.json();
  expect(Array.isArray(data)).toBe(true);
  expect(data.length).toBe(100);

  for(let obj of data){
    expect(obj.userId).toBeDefined();
    expect(obj.id).toBeDefined();
    expect(obj.title).toBeDefined();
    expect(obj.body).toBeDefined();
    expect(typeof obj.userId).toBe("number");
    expect(typeof obj.id).toBe("number");
    expect(typeof obj.title).toBe("string");
    expect(typeof obj.body).toBe("string");

    expect(obj.userId).toBeGreaterThan(0);
    expect(obj.id).toBeGreaterThan(0);
    expect(obj.title.length).toBeGreaterThan(0);
    expect(obj.body.length).toBeGreaterThan(0);


  }


  });


  test("GET	/posts/1", async({request})=>{
    let responce = await request.get(`${BASE_URL}/posts/1`);
    expect( responce.ok() ).toBe(true);
    expect( responce.status() ).toBe(200);
    let data = await responce.json();
    expect(typeof data).toBe("object");
    expect(data.userId).toBeDefined();
    expect(data.id).toBeDefined();
    expect(data.title).toBeDefined();
    expect(data.body).toBeDefined();
    expect(typeof data.userId).toBe("number");
    expect(typeof data.id).toBe("number");
    expect(typeof data.title).toBe("string");
    expect(typeof data.body).toBe("string");

    expect(data.id).toBe(1);
    expect(data.userId).toBeGreaterThan(0);
    expect(data.title.length).toBeGreaterThan(0);
    expect(data.body.length).toBeGreaterThan(0);

    expect(data.title).toContain("sunt aut facere repellat provident occaecati");
    expect (data.body).toMatch(/quia et suscipit\nsuscipit recusandae consequuntur expedita et cum/);


  });

  test("GET	/posts/1/comments", async({request})=>{
    const responce = await request.get(`${BASE_URL}/posts/1/comments`);
    expect( responce.ok() ).toBeTruthy();
    expect( responce.status() ).toEqual(200);
    const data = await responce.json();
    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBeGreaterThan(0);

    for (let obj of data){
      expect(obj.postId).toBeDefined();
      expect(obj.id).toBeDefined();
      expect(obj.email).toBeDefined();
      expect(obj.body).toBeDefined();
      expect(obj.name).toBeDefined();

      expect(obj.postId).toBe(1);
      expect(obj.id).toBeGreaterThan(0);
      expect(obj.email.length).toBeGreaterThan(0);
      expect(obj.body.length).toBeGreaterThan(0);
      expect(obj.name.length).toBeGreaterThan(0);

      expect( typeof obj.postId).toBe("number");
      expect(typeof obj.id).toBe("number");
      expect(typeof obj.email).toBe("string");
      expect(typeof obj.body).toBe("string");
      expect(typeof obj.name).toBe("string");
      expect(obj.email).toContain("@");
      expect(obj.email).toContain(".");

    };
    // const comment1 = data.find((obj) => obj.id === 1);
    // expect(comment1).toBeDefined();
    // expect(comment1.name).toBe("id labore ex et quam laborum");
    // expect(comment1.email).toBe("Eliseo@gardner.biz");
    // expect(comment1.body).toMatch(/laudantium enim quasi est quidem magnam voluptate ipsam eos/);

    
    
    // const comment2 = data.find((obj)=>obj.id===2);
    // expect(comment2).toBeDefined();
    // expect(comment2.name).toBe("quo vero reiciendis velit similique earum");
    // expect(comment2.email).toBe("Jayne_Kuhic@sydney.com");
    // expect(comment2.body).toMatch(/est natus enim nihil est dolore omnis voluptatem numquam/);

    // const comment3 = data.find((obj)=>obj.id===3);
    // expect(comment3).toBeDefined();
    // expect(comment3.name).toBe("odio adipisci rerum aut animi");
    // expect(comment3.email).toBe("Nikita@garfield.biz");
    // expect(comment3.body).toMatch(/quia molestiae reprehenderit quasi aspernatur/);

    // const comment4 = data.find((obj)=>obj.id===4);
    // expect(comment4).toBeDefined();
    // expect(comment4.name).toBe("alias odio sit");
    // expect(comment4.email).toBe("Lew@alysha.tv");
    // expect(comment4.body).toMatch(/non et atque/);

    // const comment5 = data.find((obj)=>obj.id===5);
    // expect(comment5).toBeDefined();
    // expect(comment5.name).toBe("vero eaque aliquid doloribus et culpa");
    // expect(comment5.email).toBe("Hayden@althea.biz");
    // expect(comment5.body).toMatch(/harum non quasi et ratione/);

  });


  test("GET	/comments?postId=1", async({request})=>{
    const responce = await request.get(`${BASE_URL}/comments?postId=1`);
    expect(responce.ok()).toBeTruthy();
    expect(responce.status()).toBe(200);
    const data = await responce.json();

    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBeGreaterThan(0);

    for (let obj of data){
      expect(obj.postId).toBeDefined();
      expect(obj.id).toBeDefined();
      expect(obj.email).toBeDefined();
      expect(obj.body).toBeDefined();
      expect(obj.name).toBeDefined();

      expect(obj.postId).toBe(1);
      expect(obj.id).toBeGreaterThan(0);
      expect(obj.email.length).toBeGreaterThan(0);
      expect(obj.body.length).toBeGreaterThan(0);
      expect(obj.name.length).toBeGreaterThan(0);

      expect( typeof obj.postId).toBe("number");
      expect(typeof obj.id).toBe("number");
      expect(typeof obj.email).toBe("string");
      expect(typeof obj.body).toBe("string");
      expect(typeof obj.name).toBe("string");
      expect(obj.email).toContain("@");
      expect(obj.email).toContain(".");

    };

    // const comment1 = data.find((obj) => obj.id === 1);
    // expect(comment1).toBeDefined();
    // expect(comment1.name).toBe("id labore ex et quam laborum");
    // expect(comment1.email).toBe("Eliseo@gardner.biz");
    // expect(comment1.body).toMatch(/laudantium enim quasi est quidem magnam voluptate ipsam eos/);

    // const comment2 = data.find((obj)=>obj.id===2);
    // expect(comment2).toBeDefined();
    // expect(comment2.name).toBe("quo vero reiciendis velit similique earum");
    // expect(comment2.email).toBe("Jayne_Kuhic@sydney.com");
    // expect(comment2.body).toMatch(/est natus enim nihil est dolore omnis voluptatem numquam/);

    // const comment3 = data.find((obj)=>obj.id===3);
    // expect(comment3).toBeDefined();
    // expect(comment3.name).toBe("odio adipisci rerum aut animi");
    // expect(comment3.email).toBe("Nikita@garfield.biz");
    // expect(comment3.body).toMatch(/quia molestiae reprehenderit quasi aspernatur/);

    // const comment4 = data.find((obj)=>obj.id===4);
    // expect(comment4).toBeDefined();
    // expect(comment4.name).toBe("alias odio sit");
    // expect(comment4.email).toBe("Lew@alysha.tv");
    // expect(comment4.body).toMatch(/non et atque/);

    // const comment5 = data.find((obj)=>obj.id===5);
    // expect(comment5).toBeDefined();
    // expect(comment5.name).toBe("vero eaque aliquid doloribus et culpa");
    // expect(comment5.email).toBe("Hayden@althea.biz");
    // expect(comment5.body).toMatch(/harum non quasi et ratione/);

  });

  test("POST	/posts", async({request})=>{
    const new_post = {
      userId: 1,
      title: "NEW POST 1",
      body:"New Post Body"
    };
    const response = await request.post(`${BASE_URL}/posts`, {
      data: new_post
     });
     expect(response.ok()).toBeTruthy();
     expect(response.status()).toBe(201);

     const data = await response.json();
     console.log(data.id);
     expect(data.id).toBeDefined();
     expect(data.userId).toBe(new_post.userId);
     expect(data.title).toBe(new_post.title);
     expect(data.body).toBe(new_post.body);

  });

  test("PUT	/posts/1", async({request})=>{
    const updated_post = {
      userId: 1,
      title: "UPDATE POST TITLE",
      body: "UPDATED POST BODY",
    };

     const response = await request.put(`${BASE_URL}/posts/1`, {
      data:updated_post
     });

     expect(response.ok()).toBeTruthy();
     expect(response.status()).toBe(200);

     const data = await response.json();
     expect(data.id).toBe(1);
     expect(data.userId).toBe(updated_post.userId);
     expect(data.title).toBe(updated_post.title);
     expect(data.body).toBe(updated_post.body);


  });


  test("PATCH	/posts/1", async({request})=>{
    const partial_update = {
      title: "PARTIAL UPDATED TITLE"
    };
    const response = await request.patch(`${BASE_URL}/posts/1`, {
      data: partial_update
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
    expect(data.title).toBe(partial_update.title);
    expect(data.userId).toBeDefined();
    expect(data.body).toBeDefined();



  });

  test("DELETE	/posts/1", async({request})=>{
    const response = await request.delete(`${BASE_URL}/posts/1`);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log(data);
    expect(typeof data).toBe("object");
    expect(data.id).not.toBeDefined();
    expect(data.userId).not.toBeDefined();
    expect(data.title).not.toBeDefined();
    expect(data.body).not.toBeDefined();

  });

});
