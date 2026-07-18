$gwx_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_40 || [];
function gz$gwx_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'id']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_40=true;
var x=['./pages/movie/components/movieCard/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_40_1()
var h5S=_v()
_(r,h5S)
if(_oz(z,0,e,s,gg)){h5S.wxVkey=1
}
h5S.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie/components/movieCard/_index.wxml'] = [$gwx_XC_40, './pages/movie/components/movieCard/_index.wxml'];else __wxAppCode__['pages/movie/components/movieCard/_index.wxml'] = $gwx_XC_40( './pages/movie/components/movieCard/_index.wxml' );
	;__wxRoute = "pages/movie/components/movieCard/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie/components/movieCard/_index.js";define("pages/movie/components/movieCard/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(e[n]=o[n])}return e},o=e(require("../../../../scripts/utils")),n=e(require("../../../../scripts/md5")),i=require("../../../../scripts/movie"),r=getApp(),s="ykg",a="xk",c="qxxk",u={3:{type:"sell",text:"购票",bidType:"gp"},4:{type:"presell",text:"预售",bidType:"ys"}},p={Play:{value:1,text:"播放",type:"longplay",bidType:"kzp"},Presell:{value:2,text:"预售",type:"longplay",bidType:"cspys"}};r.MovieComponent({externalClasses:["external-card-movie"],properties:{movieId:{type:Number},isLogin:{type:Boolean},topicId:{type:Number,value:0,observer:function(e){this.setData({topicId:e})}}},data:{movie:{}},attached:function(){var e=this,t=r.page(),o=t.onShow;t.onShow=function(){"wish"===e.data.buttonType&&e.getMovieInfo();for(var t=arguments.length,n=Array(t),i=0;i<t;i++)n[i]=arguments[i];o&&o.apply(this,n)}},ready:function(){this.getMovieInfo()},methods:{getMovieInfo:function(){var e=this,i=this.data,d=i.movieId,l=i.topicId,h=r.channelId,v=r.clientType,y=r.$uuidV2,g=r.$user.token,f=void 0===g?"":g,m=Math.floor(96*Math.random()+5),w="method=GET&token="+f+"&timestamp="+Date.now()+"&User-Agent=wxapp&index="+m+"&channelId="+h+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",b=(0,n.default)(w);r.request().get("/mmdb/movie/movieCard.json").query({movieId:d,clientType:v,channelId:h,ci:r.getPropSafely("$location.city.id",r,0),uuid:y,reqTraceId:o.default.getRequestId(),sign:b}).host("api").header({token:f,"content-type":"application/json"}).end().then((function(e){return e.body})).then((function(o){var n=o.data,i=n.img,h=(n.ver,n.wishst),v=n.sc,y=n.wish,g=n.showSt,f=n.viewedSt,m=n.showStateButton,w=void 0===m?{}:m,b=n.backgroundColor,x=n.cat,I=n.vodPlay,P=n.longVideoStatus;x&&(x=x.replace(/,/g," / ")),v&&(v=Number(v).toFixed(1));var T=I?parseInt(P):0,S="",M="",k="",C="";u[g]?(S=w.content,M=u[g].type,k=w.onlyPreShow?"point":u[g].bidType,C=w.color):T?T===p.Play.value?(S=p.Play.text,M=p.Play.type,k=p.Play.bidType):T===p.Presell.value&&(S=p.Presell.text,M=p.Presell.type,k=p.Presell.bidType):f?(M="seen",k=s):(M="wish",S=h?"已想看":"想看",k=h?c:a);var q="",A="";v&&"0.0"!==v?(q=v,A="score"):y&&y>50?(q=y,A="wish"):x&&(A="cat",q=x);var B={movie_id:d,topic_id:l,news_id:0,productid:0,type:k,commentId:0,sort:0,custom:{commentId:0,sort:0}},D=r.page();e.setData(t({},o.data,{img:r.img(i,{w:108,h:148}),buttonText:S,buttonType:M,buttonColor:C,showSt:g,videoStatus:T,sc:v,scWish:q,scWishClass:A,val_lab:B}),(function(){D.viewReport()})),D&&D.getBgColor&&D.getBgColor({bgColor:b,poster:i})}))},subscribeMessage:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,o){return function n(i,r){try{var s=t[i](r),a=s.value}catch(e){return void o(e)}if(!s.done)return Promise.resolve(a).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(a)}("next")}))}}(regeneratorRuntime.mark((function t(){var o;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.page().requestSubscribeMessage({tplKey:"wish",scene:"",biz:"media",isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 2:(o=t.sent).success&&o.oneMoreAccept&&"single"===o.type&&e.toast("影片上映前会通知您～");case 4:case"end":return t.stop()}}),t,e)})))()},toggleWish:function(e){var t=this,o=e.currentTarget.dataset,n=o.wishst,s=o.movieid,a=o.showst;void 0!==s&&r.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){var e=n?"delete":"post";"post"===e&&(t.subscribeMessage(),wx.vibrateShort({}));var o=1===n?0:1;(0,i.movieWish)({method:e,movieId:s,type:o,showst:a}).then((function(e){(e.data||{}).id===s&&(t.getMovieInfo(),wx.showToast({title:"已"+(n?"取消":"标记")+"想看",icon:"success",duration:1e3}))})).catch((function(e){r.page().handleError(e)}))}})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/movie/components/movieCard/_index.js'});require("pages/movie/components/movieCard/_index.js");