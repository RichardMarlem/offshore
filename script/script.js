const videos = [
    {tittle:"Viajando o mundo!", channel: "RICKY MARLEM", views: "13.876 mil", time:"Há 5 meses", durations:"10:34"},
    {tittle:"Conheça a natureza isolada!", channel: "RICKY MARLEM", views: "13.876 mil", time:"Há 1 ano", durations:"15:16"},
    {tittle:"Lugares desconhecidos, venha visitar.", channel: "RICKY MARLEM", views: "13.876 mil", time:"Há 12 dias", durations:"13:22"},
    {tittle:"Destinos inesqueciveis, conheça!", channel: "RICKY MARLEM", views: "6.158 mil", time:"Há 8 meses", durations:"4:27"},
    {tittle:"Viagem ao mundo, por onde começar?", channel: "RICKY MARLEM", views: "4.631 mil", time:"Há 2 anos", durations:"7:44"},
    {tittle:"Viagens inesqueciveis, veja!", channel: "RICKY MARLEM", views: "5.086 mil", time:"Há 17 dias", durations:"10:34"}
]

const container = document.getElementById('videos')

videos.forEach((video, i) => {
    const videoCard = document.createElement('article');

    videoCard.className = 'cursor-pointer text-red-600'

    videoCard.innerHTML = `
        <div class= "relative bg-gray-200 rounded-t-xl overflow-hidden">
            <img src="https://picsum.photos/200/300?random=${i}" class="w-full h-full object-cover hover:opacity-40">

            <span class="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded ">${video.durations}</span>
        </div>

        <div class="flex gap-3 mt-3">
            <div>
                <h3 class="text-sm font-semibold text-black">${video.tittle}</h3>
                <p class="text-black font-extralight text-[0.7rem]">${video.channel}</p>
                <p class="text-[0.7rem] text-black font-semibold" >${video.views}</p>
            </div>
            
        </div>
    
    `

    container.appendChild(videoCard)
})