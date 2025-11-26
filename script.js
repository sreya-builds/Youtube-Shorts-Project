var reels = [
  {
    ismuted:true,
    userName: "Coffee.lovers",
    likeCount: 1280,
    isLiked: false,
    commentCount: 342,
    caption: "Sunset hits different when you're alone 🌅✨",
    video: "./reels/reel1.mp4.mp4",
    userProfile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 210,
    isFollowed: false
  },
  {
    ismuted:true,
    userName: "Foodvibes",
    likeCount: 4200,
    isLiked: true,
    commentCount: 890,
    caption: "He just learned a new trick 🐶💛",
    video: "./reels/reels3.mp4",
    userProfile: "https://images.unsplash.com/photo-1507149833265-60c372daea22",
    shareCount: 520,
    isFollowed: false
  },
  {
    ismuted:true,
    userName: "lensqueen",
    likeCount: 9800,
    isLiked: false,
    commentCount: 210,
    caption: "Phone photography >>> 📸🔥",
    video: "./reels/reels4.mp4",
    userProfile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    shareCount: 180,
    isFollowed: true
  },
  {
    ismuted:true,
    userName: "citywalks",
    likeCount: 1650,
    isLiked: true,
    commentCount: 432,
    caption: "POV: Late night walks in the city 🌃",
    video: "./reels/reels6.mp4",
    userProfile: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    shareCount: 300,
    isFollowed: true
  },
  {
    ismuted:true,
    userName: "foodiezilla",
    likeCount: 2340,
    isLiked: false,
    commentCount: 540,
    caption: "This dessert was a masterpiece 😍🍰",
    video: "./reels/reels5.mp4",
    userProfile: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    shareCount: 410,
    isFollowed: false
  },
  {
    ismuted:true,
    userName: "cats_meow",
    likeCount: 18900,
    isLiked: false,
    commentCount: 320,
    caption: "New PR unlocked 🏋️🔥",
    video: "./reels/reels7.mp4",
    userProfile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    shareCount: 205,
    isFollowed: false
  },
  {
    ismuted:true,
    userName: "aesthetic.room",
    likeCount: 3120,
    isLiked: true,
    commentCount: 620,
    caption: "Room makeover in 5 seconds 🎀✨",
    video: "./reels/reels9.mp4",
    userProfile: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    shareCount: 510,
    isFollowed: true
  },
  {
    ismuted:true,
    userName: "adventure.sam",
    likeCount: 5420,
    isLiked: true,
    commentCount: 1020,
    caption: "Almost fell off the cliff 😭 but worth the shot!",
    video: "./reels/reels6.mp4",
    userProfile: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    shareCount: 790,
    isFollowed: false
  },
  {
    ismuted:true,
    userName: "dance.with.rio",
    likeCount: 2750,
    isLiked: false,
    commentCount: 460,
    caption: "Trying a new choreography 💃🔥",
    video: "./reels/reel1.mp4.mp4",
    userProfile: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    shareCount: 340,
    isFollowed: true
  },
  {
    ismuted:true,
    userName: "coding.hacks",
    likeCount: 9200,
    isLiked: false,
    commentCount: 150,
    caption: "One JavaScript trick you must know 💻✨",
    video: "./reels/reels3.mp4",
    userProfile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    shareCount: 90,
    isFollowed: true
  }
];

var allReels = document.querySelector('.allreels')
var isMuted = true
function addData(){
 var sum = ''
reels.forEach(function(elem,idx){
  
 sum = sum + ` <div class="reel">
               <video autoplay loop ${elem.ismuted?'muted':''} src="${elem.video}"></video>
               <div class ="muted" id="${idx}">
               ${elem.ismuted?'<i class="ri-volume-mute-line"></i>':' <i class="ri-volume-up-line"></i>'}
       </div>
                <div class="bottom">
                    <div class="user">
                        <img src="${elem.userProfile}" alt="">
                        <h4>${elem.userName}</h4>
                        <button id="${idx}" class ='follow'>${elem.isFollowed?'Unfollow':'Follow'}</button>
                    </div>
                    <h3>${elem.caption}</h3>
                </div>
                <div class="right">
                  <div id = ${idx} class="like">
                    <h4 class="like-icon icon">${elem.isLiked?'<i class="love ri-heart-3-fill"></i>':'<i class="ri-heart-3-line"></i>'}</h4>
                    <h6>${elem.likeCount}</h6>
                  </div>
                  <div class="comment">
                    <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                    <h6>${elem.commentCount}</h6>
                  </div>
                 <div class="share">
                    <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                    <h6>${elem.shareCount}</h6>
                  </div>
                  <div class="save">
                    <h4 class="save-icon icon"><i class="ri-more-2-fill"></i></h4>
                  </div>
                </div>
               </div> `
  
})


allReels.innerHTML = sum  
}

addData()


allReels.addEventListener('click',function(dets){
  
  if(dets.target.className == 'like'){
    if(!reels[dets.target.id].isLiked){
    reels[dets.target.id].likeCount++
    reels[dets.target.id].isLiked = true
    }
    else{
      reels[dets.target.id].likeCount--
    reels[dets.target.id].isLiked = false
    }
    addData()
  }
  if(dets.target.className == 'follow'){
    if(! reels[dets.target.id].isFollowed){
     reels[dets.target.id].isFollowed = true
  }
  else{
    reels[dets.target.id].isFollowed = false
  }
  addData()
}
if(dets.target.className == 'muted'){
    if(! reels[dets.target.id].ismuted){
     reels[dets.target.id].ismuted = true
  }
  else{
    reels[dets.target.id].ismuted = false
  }
  addData()
}
  
})