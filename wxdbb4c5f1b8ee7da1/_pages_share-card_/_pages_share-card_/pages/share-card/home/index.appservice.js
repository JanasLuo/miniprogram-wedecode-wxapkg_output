$gwx18_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_1 || [];
function gz$gwx18_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_1=true;
var x=['./pages/share-card/home/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_1_1()
var oX=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oX.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/share-card/home/index.wxml'] = [$gwx18_XC_1, './pages/share-card/home/index.wxml'];else __wxAppCode__['pages/share-card/home/index.wxml'] = $gwx18_XC_1( './pages/share-card/home/index.wxml' );
	;__wxRoute = "pages/share-card/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/share-card/home/index.js";define("pages/share-card/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../constant/share-card"),a=(e=t)&&e.__esModule?e:{default:e},i=(require("../../../scripts/store"),getApp()),r=a.default.DOMAIN;i.MoviePage({val_cid:"c_movie_qplo3tgx",data:{userId:"",ruleInfo:"",validLevel:"",orderId:"",movieImg:"",cinemaId:"",movieId:"",valid:!1,imgUrls:["https://p0.meituan.net/scarlett/78bbe57c5696f4629d41b515570646a977345.jpg","https://p0.meituan.net/scarlett/9156b8edf3d74ceb18731fe4d89ea7fe81328.jpg"]},onLoad:function(e){var t=this;this.setData({userId:i.$user.userId,movieImg:e.movieImg,orderId:e.orderId,cinemaId:e.cinemaId,movieId:e.movieId,otherUserId:e.otherUserId}),i.checkLogin({success:function(){t.getRegular(),t.getClass()}})},getRedirecUrl:function(){var e=this;i.request().get("/sns/member/new/privileges.json").header({token:i.$user.token}).query({channelId:i.channelId}).host("api").end().then((function(t){var a=t.body.data,i=!0,r=!1,o=void 0;try{for(var d,n=a[Symbol.iterator]();!(i=(d=n.next()).done);i=!0){var s=d.value;if(14==s.id){0==s.status&&(s.tag_index=s.getLv<6?"Lv"+s.getLv+"激活":"VIP激活",s.tag_info=s.getLv<6?"Lv"+s.getLv+" 激活":"VIP 激活");break}}}catch(e){r=!0,o=e}finally{try{!i&&n.return&&n.return()}finally{if(r)throw o}}e.stats("b_movie_5woyjjzz_mc",{redirectURL:"/pages/webview/webview?url=https%3A%2F%2Fm.maoyan.com%2Fasgard%2Fvip%2Fprivilege%2F14"}),wx.navigateTo({url:"/pages/webview/webview?url=https%3A%2F%2Fm.maoyan.com%2Fasgard%2Fvip%2Fprivilege%2F14"})}))},onShareAppMessage:function(e){var t=this.data,a=t.orderId,i=t.cinemaId,r=t.movieId;return{title:"定制分享卡，给Ta一个惊喜，给家人一份祝福",imageUrl:"https://p0.meituan.net/scarlett/9156b8edf3d74ceb18731fe4d89ea7fe81328.jpg",path:"pages/movie/index?redirect="+encodeURIComponent("/pages/share-card/home/index?orderId="+a+"&cinemaId="+i+"&movieId="+r)}},getRegular:function(){var e=this;i.request().get(r+"/activity/share/card/settings.json").header({Token:i.$user.token}).end().then((function(t){var a=t.body.data;e.setData({ruleInfo:a.settings.ruleInfo,validLevel:a.settings.validLevel})}))},getClass:function(){var e=this;i.request().get(r+"/activity/share/card/valid.json").header({Token:i.$user.token}).end().then((function(t){var a=t.body.data;e.setData({valid:a.valid})}))},goDetail:function(){var e=this.data,t=e.valid,a=e.orderId,r=e.cinemaId,o=e.movieId,d=(e.userId,e.otherUserId),n=e.movieImg;if(d)if(t)this.stats("b_movie_5woyjjzz_mc",{redirectURL:"/pages/share-card/detail/index?orderId="+a+"&cinemaId="+r+"&movieId="+o+"&movieImg="+n}),wx.navigateTo({url:"/pages/share-card/detail/index?orderId="+a+"&cinemaId="+r+"&movieId="+o+"&movieImg="+n});else{var s="/pages/webview/webview?url="+encodeURIComponent("https://m.maoyan.com/apollo/vip?growth=true");this.stats("b_movie_5woyjjzz_mc",{redirectURL:s}),i.goto({url:s})}else this.getRedirecUrl()},goPrivilege:function(){wx.navigateTo({url:"/pages/webview/webview?url="+encodeURIComponent("https://m.maoyan.com/apollo/vip")})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/share-card/home/index.js'});require("pages/share-card/home/index.js");