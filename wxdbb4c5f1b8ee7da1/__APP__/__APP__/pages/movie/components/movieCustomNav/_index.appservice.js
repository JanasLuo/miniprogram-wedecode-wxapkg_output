$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top-header-content'])
Z([a,[3,'padding-top: '],[[7],[3,'naviPaddingTop']],[3,'px; padding-bottom: '],[[7],[3,'naviPaddingBottom']],[3,'px']])
Z([3,'searchTap'])
Z([a,[3,'search-content '],[[2,'?:'],[[7],[3,'isHomePage']],[1,'border-red'],[1,'']]])
Z([[8],'bid',[1,'b_mef5h1zy']])
Z([3,'b_mef5h1zy'])
Z([a,[3,'height: '],[[7],[3,'navHeight']],[3,'px; border-radius: '],[[2,'?:'],[[7],[3,'isHomePage']],[[2,'-'],[[7],[3,'navHeight']],[1,2]],[[7],[3,'navHeight']]],z[1][5]])
Z([3,'swiperChange'])
Z([3,'search-swiper'])
Z([3,'3000'])
Z([[7],[3,'searchList']])
Z([3,'index'])
Z([3,'doNothing'])
Z([3,'search-swiper-item scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'type',[[2,'?:'],[[2,'==='],[[7],[3,'searchType']],[1,'mytWords']],[1,0],[[6],[[6],[[7],[3,'hotMovies']],[[7],[3,'index']]],[3,'type']]]],[[8],'index',[[6],[[6],[[7],[3,'hotMovies']],[[7],[3,'index']]],[3,'index']]]],[[8],'keyword',[[2,'?:'],[[2,'==='],[[7],[3,'searchType']],[1,'mytWords']],[[6],[[6],[[7],[3,'mytConfig']],[[7],[3,'index']]],[3,'searchWord']],[[6],[[6],[[7],[3,'hotMovies']],[[7],[3,'index']]],[3,'name']]]]],[[8],'tag_name',[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'searchType']],[1,'mytWords']],[[6],[[6],[[7],[3,'mytConfig']],[[7],[3,'index']]],[3,'icon_text']]],[[6],[[6],[[7],[3,'mytConfig']],[[7],[3,'index']]],[3,'icon_text']],[1,'']]]])
Z([3,'b_movie_8qtgixpo_mv'])
Z([[6],[[7],[3,'item']],[3,'icon_text']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./pages/movie/components/movieCustomNav/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
var c7S=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o8S=_n('slot')
_(c7S,o8S)
var l9S=_mz(z,'view',['bindtap',2,'class',1,'data-tag_lab',2,'data-val_bid',3,'style',4],[],e,s,gg)
var a0S=_mz(z,'swiper',['autoplay',-1,'circular',-1,'vertical',-1,'bindchange',7,'class',1,'interval',2],[],e,s,gg)
var tAT=_v()
_(a0S,tAT)
var eBT=function(oDT,bCT,xET,gg){
var fGT=_mz(z,'swiper-item',['catchtouchmove',12,'class',1,'data-val_lab',2,'data-view_bid',3],[],oDT,bCT,gg)
var cHT=_v()
_(fGT,cHT)
if(_oz(z,16,oDT,bCT,gg)){cHT.wxVkey=1
}
cHT.wxXCkey=1
_(xET,fGT)
return xET
}
tAT.wxXCkey=2
_2z(z,10,eBT,e,s,gg,tAT,'item','index','index')
_(l9S,a0S)
_(c7S,l9S)
_(r,c7S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie/components/movieCustomNav/_index.wxml'] = [$gwx_XC_41, './pages/movie/components/movieCustomNav/_index.wxml'];else __wxAppCode__['pages/movie/components/movieCustomNav/_index.wxml'] = $gwx_XC_41( './pages/movie/components/movieCustomNav/_index.wxml' );
	;__wxRoute = "pages/movie/components/movieCustomNav/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie/components/movieCustomNav/_index.js";define("pages/movie/components/movieCustomNav/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(t[a]=r[a])}return t},e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],a=!0,n=!1,i=void 0;try{for(var o,s=t[Symbol.iterator]();!(a=(o=s.next()).done)&&(r.push(o.value),!e||r.length!==e);a=!0);}catch(t){n=!0,i=t}finally{try{!a&&s.return&&s.return()}finally{if(n)throw i}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../../../../scripts/utils"),a=getApp(),n=require("../../../../scripts/advert"),i=require("../../../../constant/myt"),o=i.mpt_bid,s=i.mge_bid,c="mytWords",h="hotWords",u={positionId:2587,ad_id:"",materialId:"",ci:""};a.MovieComponent({properties:{showCity:{type:Boolean,value:!0},skinColor:{type:String,value:""},dynamicClass:{type:String,value:"",observer:function(t){this.setData({dynamicClass:t})}},isHomePage:{type:Boolean,value:!1}},data:{current:0,searchType:"",mytConfig:[],hotMovies:[],searchList:["找影视剧、影院、演出"]},methods:{searchTap:function(){var t=this.data,e=t.current,r=t.searchType,n=t.mytConfig,o=t.hotMovies,d="/pages/search/index?isHomePage="+t.isHomePage+"&keyword=&type=-1",l="",p="",f="",g="",y="";switch(r){case c:n[e]&&(l=n[e].searchWord||"",p=n[e].link||"",f=n[e].icon_text||"",d+="&placeholder="+l+"&link="+encodeURIComponent(p)+"&mytTag="+f),i.props.stats(s,u);break;case h:o[e]&&(l=o[e].name||"",p=o[e].jumpUrl||"",g=o[e].index||0,y=o[e].type||""),d+="&placeholder="+l+"&searchUrl="+encodeURIComponent(p)+"&searchIdx="+g+"&searchType="+y}a.goto(d)},gotoBuy:function(){a.goto("/pages/cinema/index"),a.$cinema_activeTab=1,this.stats("b_movie_ogojco0n_mc")},getData:function(){var t=this;Promise.all([this.getMYTData(),this.getHotSearchWordData()]).then((function(r){var a=e(r,2),n=a[0],i=a[1];t.setData({mytConfig:n,hotMovies:i}),t.handleSearchList()}))},getMYTData:function(){return new Promise((function(t){n.fetch({positionIds:2517},(function(e){if(e.length){var r=a.getPropSafely("$location.city.id",a,0);Object.assign(u,{ad_id:e[0].adId,materialId:e[0].materialId,ci:r}),i.props.stats(o,u)}t(e)}))}))},getHotSearchWordData:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function a(n,i){try{var o=e[n](i),s=o.value}catch(t){return void r(t)}if(!o.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function n(){var i,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,r.prepareCommonParam)();case 2:return i=e.sent,o=(0,r.getRequestId)(),e.abrupt("return",a.request().get("/mmdb/core/movie/hotWords.json").query(t({},i,{reqTraceId:o})).header({token:a.$user.token,"content-type":"application/json;charset=utf-8"}).host("api").end().then((function(t){var e=t.body.data.hotWords;return void 0===e?[]:e})));case 5:case"end":return e.stop()}}),n,e)})))()},swiperChange:function(t){this.setData({current:t.detail.current})},handleSearchList:function(){var t=this.data,e=t.mytConfig,r=t.hotMovies,n=t.current,i=a.get("mytKeywords")||[],o=e.map((function(t){var e=t.materialItems,r=void 0===e?[]:e,a=!0,n=!1,i=void 0;try{for(var o,s=r[Symbol.iterator]();!(a=(o=s.next()).done);a=!0){var c=o.value,h=c.code,u=c.value;"icon_text"===h&&u&&u.length>4?t[h]=""+u.slice(0,4):t[h]=u}}catch(t){n=!0,i=t}finally{try{!a&&s.return&&s.return()}finally{if(n)throw i}}return t})).filter((function(t){return!i.includes(t.searchWord)}));if(o.length){var s=o.map((function(t){return{searchWord:t.searchWord,icon_text:t.icon_text}}));this.setData({searchList:s,mytConfig:o,searchType:c,current:1===o.length?0:n})}else if(r.length){var u=[],d=!0,l=!1,p=void 0;try{for(var f,g=r[Symbol.iterator]();!(d=(f=g.next()).done);d=!0){var y=f.value.name;u.push(y)}}catch(t){l=!0,p=t}finally{try{!d&&g.return&&g.return()}finally{if(l)throw p}}this.setData({searchList:u,searchType:h})}else this.setData({searchList:["找影视剧、影院、演出"],searchType:""})}},created:function(){this.getData()},attached:function(){var t=this,e=a.page(),r=e.onShow;e.onShow=function(){var n=(e._data||{}).city||{},i=(a.models.location.get()||{}).city;i&&i.id!==n.id?t.getData():t.handleSearchList();for(var o=arguments.length,s=Array(o),c=0;c<o;c++)s[c]=arguments[c];r&&r.apply(this,s)};var n=a.systemInfoSync(),i=n.screenWidth/750,o=wx.getMenuButtonBoundingClientRect(),s=90*i+n.statusBarHeight-o.bottom,c=o.top-n.statusBarHeight;this.setData({navigtaionHeight:n.statusBarHeight,navHeight:o.height,rightWidth:o.width,isIphone:a.isIphone,naviPaddingBottom:this.data.isHomePage?c:s,naviPaddingTop:c,naviHeight:this.data.isHomePage?2*c+o.height:null})}})}();
},{isPage:false,isComponent:true,currentFile:'pages/movie/components/movieCustomNav/_index.js'});require("pages/movie/components/movieCustomNav/_index.js");