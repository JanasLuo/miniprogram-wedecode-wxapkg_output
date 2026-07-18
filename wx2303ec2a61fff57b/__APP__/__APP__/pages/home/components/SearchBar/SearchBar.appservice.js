$gwx_XC_146=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_146 || [];
function gz$gwx_XC_146_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_146_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_146_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_146_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-bar__wrapper'])
Z([3,'onToCitySelectPage'])
Z([3,'search-bar__left'])
Z([3,'arrow-down'])
Z([3,'onToSearchPage'])
Z([3,'search-bar__right'])
Z([3,'icon-search'])
Z([3,'/miniprogram/icon/icon-search.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_146_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_146_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_146=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_146=true;
var x=['./pages/home/components/SearchBar/SearchBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_146_1()
var oXLB=_n('view')
_rz(z,oXLB,'class',0,e,s,gg)
var cYLB=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var oZLB=_n('van-icon')
_rz(z,oZLB,'name',3,e,s,gg)
_(cYLB,oZLB)
_(oXLB,cYLB)
var l1LB=_mz(z,'view',['bind:tap',4,'class',1],[],e,s,gg)
var a2LB=_mz(z,'oss-image',['class',6,'url',1],[],e,s,gg)
_(l1LB,a2LB)
_(oXLB,l1LB)
_(r,oXLB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_146";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_146();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/components/SearchBar/SearchBar.wxml'] = [$gwx_XC_146, './pages/home/components/SearchBar/SearchBar.wxml'];else __wxAppCode__['pages/home/components/SearchBar/SearchBar.wxml'] = $gwx_XC_146( './pages/home/components/SearchBar/SearchBar.wxml' );
	;__wxRoute = "pages/home/components/SearchBar/SearchBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/components/SearchBar/SearchBar.js";define("pages/home/components/SearchBar/SearchBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("@/utils/eventBus"))&&t.__esModule?t:{default:t};var c=getApp();Component({properties:{},data:{city:"",adcode:""},lifetimes:{attached:function(){e.default.on("changeLocation",this.changeCity.bind(this));var t=wx.getStorageSync("SELECTED_CITY_KEY");t?this.setData({city:t.city,adcode:t.adcode}):c.getLocationPromise().then(this.handleLocationSuccess.bind(this)).catch(this.handleLocationError.bind(this))},detached:function(){e.default.off("changeLocation",this.changeCity)}},methods:{handleLocationSuccess:function(t){var e=t.selectedCity;this.setData({city:e.city,adcode:e.adcode}),this.triggerEvent("changelocation",e)},handleLocationError:function(t){var e=t.selectedCity;this.setData({city:e.city,adcode:e.adcode}),this.triggerEvent("changelocation",e)},onToCitySelectPage:function(){wx.reportEvent("city_selection_btn_click",{}),wx.navigateTo({url:"/pages/citySelector/citySelector"})},onToSearchPage:function(){wx.navigateTo({url:"/pages/search/search"})},changeCity:function(t){this.setData({city:t.city,adcode:t.adcode}),this.triggerEvent("changelocation",t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/components/SearchBar/SearchBar.js'});require("pages/home/components/SearchBar/SearchBar.js");