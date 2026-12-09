const videos = [
    {tittle:"Curso HTML", channel: "Ricky Marlem", views: "13.876", time:"Há 5 dias", durations:"10:34"},
    {tittle:"Curso JavaScript", channel: "Ricky Marlem", views: "13.876", time:"Há 5 dias", durations:"15:16"},
    {tittle:"Curso CSS", channel: "Ricky Marlem", views: "13.876", time:"Há 5 dias", durations:"13:22"},
    {tittle:"Curso CSS3", channel: "Ricky Marlem", views: "6.158", time:"Há 5 dias", durations:"4:27"},
    {tittle:"Curso HTML5", channel: "Ricky Marlem", views: "4.631", time:"Há 5 dias", durations:"7:44"},
    {tittle:"Curso Python", channel: "Ricky Marlem", views: "5.086", time:"Há 5 dias", durations:"10:34"}
]

const container = document.getElementById('videos')

videos.forEach((video, i) => {
    const videoCard = document.createElement('article');

    videoCard.className = 'cursor-pointer text-red-600'

    videoCard.innerHTML = `
        <div class= "relative bg-gray-200 rounded-t-xl overflow-hidden">
            <img src="https://picsum.photos/200/300?random=${i}" class="w-full h-full object-cover">

            <span class="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded ">${video.durations}</span>
        </div>

        <div>
            <h1 class="text-sm font-semibold text-black">${videos.tittle}</h1>
        </div>
    
    `

    container.appendChild(videoCard)
})