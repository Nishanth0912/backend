
// setTimeout(() => {
    
    // console.log("Chandra's Escape and Arrival in Bengaluru:");
    // console.log("The film opens with a high-action sequence where Chandra is in an urban battlefield, speaking to her associate Prakash. She is escaping with a 'precious cargo' while being pursued by 'Ishtar's people'. Immediately following this, she arrives in Bengaluru (Bangalore), attempting to live a low-profile, solitary life and working a night job at a cafe/bakery.");

    // setTimeout(() => {
    //     console.log("Chandra Encounters the Organ Trafficking Ring:");
    //     console.log("Chandra's life intersects with her neighbors, the good-hearted but aimless Sunny and his friends, when she gets entangled with a local crime network led by the corrupt police inspector Nachiyappa. In one telling scene, she fiercely protects a female coworker from an acid attack by a gang member, showcasing her hidden powers and fighting skills.");
    // }, 2000)


    // setTimeout(() => {
    //     console.log("Sunny Discovers Chandra's Secret:");
    //     console.log("Sunny, who is initially infatuated with Chandra, grows suspicious of her mysterious behavior. He eventually witnesses her vulnerability when her skin is burned by sunlight and discovers that she heals herself by consuming packets of blood. This reveals her true nature as the mythical figure, a reimagined Yakshi from Kerala folklore.");
    // }, 3000)

    // setTimeout(() => {
    //     console.log("Final Confrontation and Aftermath:");
    //     console.log(" Chandra successfully takes down the organ trafficking gang. In the climax, the fully transformed Nachiyappa (who has also gained powers after being bitten by her) confronts her in front of Sunny and his friends. After a bloody battle, Chandra kills Nachiyappa with a dagger. She then retreats underground, promising to return if needed, leaving Sunny and his injured friends behind.");
    // }, 4000)

// }, 1000)

const delay = (ms)=>{
 return new Promise((res)=>{
    setTimeout(res,ms)
 })
}

 const story = async ()=>{

    await delay(1000);
    console.log("Scene :1  Chandra's Escape and Arrival in Bengaluru:");
    console.log("The film opens with a high-action sequence where Chandra is in an urban battlefield, speaking to her associate Prakash. She is escaping with a 'precious cargo' while being pursued by 'Ishtar's people'. Immediately following this, she arrives in Bengaluru (Bangalore), attempting to live a low-profile, solitary life and working a night job at a cafe/bakery.");

    await delay(2000);
    console.log("Scene :2 Chandra Encounters the Organ Trafficking Ring:");
    console.log("Chandra's life intersects with her neighbors, the good-hearted but aimless Sunny and his friends, when she gets entangled with a local crime network led by the corrupt police inspector Nachiyappa. In one telling scene, she fiercely protects a female coworker from an acid attack by a gang member, showcasing her hidden powers and fighting skills.");

    await delay(3000);
    console.log("Scene :3 Sunny Discovers Chandra's Secret:");
    console.log("Sunny, who is initially infatuated with Chandra, grows suspicious of her mysterious behavior. He eventually witnesses her vulnerability when her skin is burned by sunlight and discovers that she heals herself by consuming packets of blood. This reveals her true nature as the mythical figure, a reimagined Yakshi from Kerala folklore.");

    await delay(4000);
    console.log("Scene :4 Final Confrontation and Aftermath:");
    console.log(" Chandra successfully takes down the organ trafficking gang. In the climax, the fully transformed Nachiyappa (who has also gained powers after being bitten by her) confronts her in front of Sunny and his friends. After a bloody battle, Chandra kills Nachiyappa with a dagger. She then retreats underground, promising to return if needed, leaving Sunny and his injured friends behind.");

}

story()

