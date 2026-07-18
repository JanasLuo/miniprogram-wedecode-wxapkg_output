$gwx18_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_2 || [];
function gz$gwx18_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'recordUrl']])
Z([[2,'=='],[[7],[3,'userId']],[[7],[3,'otherUserId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_2=true;
var x=['./pages/share-card/share/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_2_1()
var aZ=e_[x[0]].j
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(r,e2)
if(_oz(z,1,e,s,gg)){e2.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
t1.wxXCkey=1
e2.wxXCkey=1
aZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/share-card/share/index.wxml'] = [$gwx18_XC_2, './pages/share-card/share/index.wxml'];else __wxAppCode__['pages/share-card/share/index.wxml'] = $gwx18_XC_2( './pages/share-card/share/index.wxml' );
	;__wxRoute = "pages/share-card/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/share-card/share/index.js";define("pages/share-card/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var t,r,a=require("../../../constant/share-card"),n=(r=a)&&r.__esModule?r:{default:r},o=getApp(),i=o.require("scripts/date2"),s=(require("../../../scripts/utils"),n.default.DOMAIN),d=null;o.MoviePage({val_cid:"c_movie_p1hmzv9c",data:(t={timestamp:"",userId:"",imgCover:[],imgList:[],picUrls:[],tmpUrls:[],content:"",recordUrl:"",recordDuration:"",controlType:"",controlStatus:"",cardId:"",authorId:"",imgwidth:750,current:0,imgheights:[]},e(t,"controlStatus","play-ready"),e(t,"orderId",""),e(t,"cinemaId",""),e(t,"movieId",""),e(t,"movieImg",""),e(t,"otherUserId",""),e(t,"nickName",""),e(t,"avatarUrl",""),e(t,"indicatorDots",!0),t),onLoad:function(e){var t=this;d=wx.createInnerAudioContext(),this.setData({timestamp:Date.now(),nickName:o.$user.wxUserInfo.userInfo.nickName,avatarUrl:o.$user.wxUserInfo.userInfo.avatarUrl,userId:o.$user.userId,movieId:e.movieId,movieImg:e.movieImg,orderId:e.orderId,cinemaId:e.cinemaId,otherUserId:e.otherUserId?e.otherUserId:""}),e.authorId&&this.setData({authorId:e.authorId,timestamp:e.timestamp});var r=this.data,a=r.authorId;if(r.orderId,a)this.getSharecard();else{var n=this.data.orderId,i=this.searchStorage(n),s=o.get("confessionReleaseObj");i&&(this.setData({userInfo:o.$user.wxUserInfo.userInfo,imgCover:s[i].imgCover?s[i].imgCover:[],imgList:s[i].imgList?s[i].imgList:[],content:s[i].content?s[i].content:"",num:s[i].content?s[i].content.length:0,recordUrl:s[i].recordUrl?s[i].recordUrl:"",recordDuration:s[i].recordDuration?s[i].recordDuration:60}),s[i].recordUrl&&this.setData({controlType:"play",controlStatus:"play-ready"}));var c=this.data,u=c.imgCover,l=c.imgList;0===l.length?u&&this.setData({picUrls:u}):this.setData({picUrls:l})}this.data.picUrls.length<2&&this.setData({indicatorDots:!1}),d.onPlay((function(){t.setData({controlStatus:"pendding"})})),d.onPause((function(){t.setData({controlStatus:"play-pause"})})),d.onStop((function(){t.setData({controlStatus:"play-ready"})})),d.onEnded((function(){t.setData({controlStatus:"play-ready"})}))},onUnload:function(){d.destroy()},onHide:function(){d.destroy()},searchStorage:function(e){var t=o.get("confessionReleaseObj");for(var r in t)if(t[r].orderId==e)return r},saveStorage:function(e,t){var r=o.get("confessionReleaseObj")||[];t?r[t]=e:r.push(e),o.set("confessionReleaseObj",r)},getSharecard:function(){var e=this,t=this.data,r=t.orderId,a=t.authorId,n=t.timestamp;o.request().get(s+"/activity/share/card/"+r+".json?authorId="+a+"&timestamp="+n).header({Token:o.$user.token}).end().then((function(t){var r=t.body.data,a=[];(a=r.shareCard.picUrls).length>1&&a.shift(),e.setData({picUrls:a,content:r.shareCard.content,recordUrl:r.shareCard.audioUrl,created:new i(r.shareCard.timestamp).toString("M月dd日 HH:mm"),nickName:r.shareCard.nickName,avatarUrl:r.shareCard.avatarUrl}),e.data.picUrls.length<2?e.setData({indicatorDots:!1}):e.setData({indicatorDots:!0})}))},recordHandle:function(){var e=this.data.controlStatus;"play-ready"===e?(d.autoplay=!0,d.src=this.data.recordUrl,d.play()):"pendding"===e&&d.stop()},upLoadFile:function(e,t,r){var a=this,n=0===e?"图片":"录音";return o.wx2promiseify(wx.uploadFile,{url:s+"/activity/share/upload.json",filePath:t,name:"file",header:{token:o.$user.token,"content-type":"multipart/form-data"},formData:{fileType:e},success:function(e){return JSON.parse(e.data)},fail:function(e){a.loading(!1),r&&a.toast(n+"上传失败")}})},onShareAppMessage:function(e){var t=o.$user.userId||"",r=this.data,a=r.cinemaId,n=r.movieId,i=r.timestamp,s=r.orderId,d=r.movieImg;if(r.otherUserId,"button"==e.from){var c="/pages/ticketShare/index?orderId="+s+"&cinemaId="+a+"&movieId="+n+"&otherUserId="+t+"&timestamp="+i+"&authorId="+t;return{title:"@"+o.$user.wxUserInfo.userInfo.nickName+"邀你看电影",imageUrl:decodeURIComponent(d).replace(/w.h/,"755.400"),path:"pages/movie/index?redirect="+encodeURIComponent(c)}}return{title:"定制分享卡，给Ta一个惊喜，给家人一份祝福",imageUrl:"https://p0.meituan.net/scarlett/9156b8edf3d74ceb18731fe4d89ea7fe81328.jpg",path:"pages/movie/index?redirect="+encodeURIComponent("/pages/share-card/home/index?orderId="+s+"&cinemaId="+a+"&movieId="+n)}},createCard:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(n,o){try{var i=t[n](o),s=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function e(){var r,a,n,i,d,c,u,l,m,h;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.isRequesting){e.next=2;break}return e.abrupt("return");case 2:if(t.isRequesting=!0,r=t.data,a=r.content,n=r.imgCover,i=r.imgList,d=r.recordUrl,c="",!d){e.next=9;break}return e.next=8,t.upLoadFile(1,d,!0).then((function(e){return JSON.parse(e.data).data.file.url}));case 8:c=e.sent;case 9:if(n){e.next=14;break}return t.toast("请添加封面图片～"),e.abrupt("return");case 14:if(a){e.next=17;break}return t.toast("请添加文字内容～"),e.abrupt("return");case 17:u=n.concat(i),l=t.data,m=l.timestamp,h=l.orderId,o.request().post(s+"/activity/share/card.json").header({token:o.$user.token,"content-type":"application/json"}).query().send({content:a.trim(),picUrls:u,audioUrl:c||"",orderId:h,timestamp:m}).end((function(e,r){if(e)setTimeout((function(){t.toast(e.res.data.error.message)}),1e3);else{if(t.loading(!1),r.body.data.shareCard){var a=r.body.data;t.setData({cardId:a.shareCard.id,authorId:a.shareCard.authorId})}else t.toast(r.body.error.message);t.isRequesting=!1}}));case 20:case"end":return e.stop()}}),e,t)})))()},imageLoad:function(e){var t=e.detail.width,r=e.detail.height;r=750/(t/r);var a=this.data.imgheights;a[e.target.dataset.id]=r,this.setData({imgheights:a})},bindchange:function(e){this.setData({current:e.detail.current})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/share-card/share/index.js'});require("pages/share-card/share/index.js");