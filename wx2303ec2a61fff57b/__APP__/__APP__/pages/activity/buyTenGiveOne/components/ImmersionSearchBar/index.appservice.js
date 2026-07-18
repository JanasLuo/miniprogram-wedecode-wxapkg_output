$gwx_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_83 || [];
function gz$gwx_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'background']])
Z([[7],[3,'placeholderElement']])
Z([3,'goToSearchPage'])
Z([3,'search-input-wrapper'])
Z([3,'/miniprogram/activity/buyTenGiveOne/search.webp'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_83=true;
var x=['./pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_83_1()
var oZT=_mz(z,'NavBar',['fixed',-1,'useContentSlot',-1,'backgroundColor',0,'placeholderElement',1],[],e,s,gg)
var l1T=_mz(z,'view',['bind:tap',2,'class',1],[],e,s,gg)
var a2T=_n('oss-image')
_rz(z,a2T,'url',4,e,s,gg)
_(l1T,a2T)
_(oZT,l1T)
_(r,oZT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.wxml'] = [$gwx_XC_83, './pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.wxml'] = $gwx_XC_83( './pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.js";define("pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("@/utils/eventBus"))&&t.__esModule?t:{default:t};var a=getApp();Component({properties:{background:{type:String,value:"transparent"},inputBackground:{type:String,value:"#f7f7f7"},placeholder:{type:String,value:"搜索教练名/健身运动名"},placeholderStyle:{type:Object,value:{color:"#B2B1B7",fontSize:"13px"}},placeholderElement:{type:Boolean,value:!1},activityId:{type:String,value:""}},data:{menuButtonHeight:a.globalData.menuButtonHeight,navBarHeight:a.globalData.navBarHeight,menuButtonPadding:a.globalData.menuButtonPadding,city:"",adcode:""},ready:function(){e.default.on("changeLocation",this.changeCity.bind(this));var t=wx.getStorageSync("SELECTED_CITY_KEY");t?this.setData({city:t.city,adcode:t.adcode}):a.getLocationPromise().then(this.handleLocationSuccess.bind(this)).catch(this.handleLocationError.bind(this))},methods:{handleLocationSuccess:function(t){var e=t.selectedCity;this.setData({city:e.city,adcode:e.adcode}),this.triggerEvent("changelocation",e)},handleLocationError:function(t){var e=t.selectedCity;this.setData({city:e.city,adcode:e.adcode}),this.triggerEvent("changelocation",e)},goToCitySelectPage:function(){wx.reportEvent("city_selection_btn_click",{}),wx.navigateTo({url:"/pages/citySelector/citySelector"})},goToSearchPage:function(){wx.navigateTo({url:"/pages/activity/buyTenGiveOne/search/search?activityId="+this.data.activityId})},changeCity:function(t){this.setData({city:t.city,adcode:t.adcode}),this.triggerEvent("changelocation",t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.js'});require("pages/activity/buyTenGiveOne/components/ImmersionSearchBar/index.js");