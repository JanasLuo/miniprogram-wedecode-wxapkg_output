$gwx58_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_2 || [];
function gz$gwx58_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_2=true;
var x=['./pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_2_1()
var h9=_n('slot')
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'] = [$gwx58_XC_2, './pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml'] = $gwx58_XC_2( './pages/overseas-homepage/movie/components/movieCustomNav/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/movie/components/movieCustomNav/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/movie/components/movieCustomNav/_index.js";define("pages/overseas-homepage/movie/components/movieCustomNav/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},e=require("../../../../../scripts/utils"),r=getApp();r.MovieComponent({properties:{skinColor:{type:String,value:""},dynamicClass:{type:String,value:"",observer:function(t){this.setData({dynamicClass:t})}},isBgChangeToWhite:{type:Boolean,value:!1}},data:{current:0,searchList:["找演出、景点门票、热门电影"]},methods:{searchTap:function(){var t=this.data,e=t.current,n=t.searchList,a="/pages/search/index?keyword=&type=-1",o="",i="";this.hotWords.length>0&&this.hotWords[e]?(o=this.hotWords[e].name||"",i=this.hotWords[e].jumpUrl||"",a+="&placeholder="+o+"&searchUrl="+encodeURIComponent(i)+"&searchIdx="+this.hotWords[e].index+"&searchType="+this.hotWords[e].type):a+="&placeholder="+n[0],r.goto(a)},getData:function(){var t=this;this.getHotSearchWordData().then((function(e){t.hotWords=e,t.handleSearchList()}))},getHotSearchWordData:function(){var n=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(a,o){try{var i=e[a](o),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function a(){var o,i;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,e.prepareCommonParam)();case 2:return o=n.sent,i=(0,e.getRequestId)(),n.abrupt("return",r.request().get("/mmdb/core/movie/hotWordsV2.json").query(t({},o,{reqTraceId:i})).header({token:r.$user.token,"content-type":"application/json;charset=utf-8"}).host("api").end().then((function(t){var e=(t.body.data||{}).hotWords;return void 0===e?[]:e})));case 5:case"end":return n.stop()}}),a,n)})))()},swiperChange:function(t){var e=t.detail.current||0;this.setData({current:e}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:this.hotWords[e].name})},handleSearchList:function(){if(this.hotWords.length>0){var t=[],e=!0,r=!1,n=void 0;try{for(var a,o=this.hotWords[Symbol.iterator]();!(e=(a=o.next()).done);e=!0){var i=a.value.name;t.push(i)}}catch(t){r=!0,n=t}finally{try{!e&&o.return&&o.return()}finally{if(r)throw n}}this.setData({searchList:t}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:this.hotWords[0].name})}else this.setData({searchList:["找演出、景点门票、热门电影"]}),this.stats("view","b_movie_n0ur1rgh_mv",{keyword:""})}},created:function(){this.hotWords=[],this.getData()},attached:function(){var t=this,e=r.page(),n=e.onShow;e.onShow=function(){var a=(e._data||{}).city||{},o=(r.models.location.get()||{}).city;o&&o.id!==a.id?t.getData():t.handleSearchList();for(var i=arguments.length,s=Array(i),h=0;h<i;h++)s[h]=arguments[h];n&&n.apply(this,s)};var a=r.systemInfoSync(),o=a.screenWidth/750,i=wx.getMenuButtonBoundingClientRect(),s=90*o+a.statusBarHeight-i.bottom,h=i.top-a.statusBarHeight;this.setData({navigtaionHeight:a.statusBarHeight,navHeight:i.height,rightWidth:i.width,isIphone:r.isIphone,naviPaddingBottom:s,naviPaddingTop:h})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/movie/components/movieCustomNav/_index.js'});require("pages/overseas-homepage/movie/components/movieCustomNav/_index.js");