$gwx102_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_74 || [];
function gz$gwx102_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debounce'])
Z([a,[3,'locateIcon '],[[2,'?:'],[[7],[3,'deliveryAbilityTipsHasLength']],[1,'has-safety'],[1,'']]])
Z([3,'onTapMapRelocate-800'])
Z([3,'https://p1.meituan.net/paotui/kd89pz9z9nf.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_74=true;
var x=['./paotui/pages/index/components/locateIconNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_74_1()
var oTY=_mz(z,'image',['bind:tap',0,'class',1,'data-tap-method',1,'src',2],[],e,s,gg)
_(r,oTY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/locateIconNew/index.wxml'] = [$gwx102_XC_74, './paotui/pages/index/components/locateIconNew/index.wxml'];else __wxAppCode__['paotui/pages/index/components/locateIconNew/index.wxml'] = $gwx102_XC_74( './paotui/pages/index/components/locateIconNew/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/locateIconNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/locateIconNew/index.js";define("paotui/pages/index/components/locateIconNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../npm/tslib/tslib.es6.js"),i=require("../../../../modules/utils/serialize.js"),n=require("../../store/index.js"),a=require("../../store/util.js"),s=t(require("../../../../modules/customComponent.js")),r=require("../../../../modules/utils/privacy.js");(0,s.default)({attached:function(){(0,n.useStore)(this,["deliveryAbilityTipsHasLength"])},ready:function(){this.observerLocateIcon()},methods:{observerLocateIcon:function(){this.createIntersectionObserver().relativeToViewport({top:-160}).observe(".locateIcon",(function(t){(0,n.dispatch)({showNavigatorBarSpecialStyle:0===t.intersectionRatio})}))},onTapMapRelocate:function(){return(0,e.__awaiter)(this,void 0,void 0,(function(){var t,s,o,c;return(0,e.__generator)(this,(function(e){switch(e.label){case 0:return(0,n.getState)().isLoading?[2]:((0,n.dispatch)({mapClass:"centerPoint normalStatus",userChangelocate:!0}),t=!0,[4,(0,n.dispatch)((function(t){return t.wxLocation}),r.PermissionToken.MainClickRelocate).catch((function(e){return(null==e?void 0:e.message)===String(r.PermissionStatus.refused)&&(t=!1,(0,n.dispatch)((function(t){return t.showLocationAuthModalIfNeeded}))),!1}))]);case 1:return e.sent()?(s=(0,n.getState)().actualLocation,o=s.lat,c=s.lng,o&&c?((0,n.dispatch)((function(t){return t.locating})),(0,n.dispatch)((function(t){return t.updateActPoint}),{lat:o,lng:c}),(0,n.dispatch)({selectedType:0}),(0,n.dispatch)({scale:16}),(0,n.dispatch)((function(t){return t.reverseCity}),{lat:o,lng:c}).then((function(t){(0,n.dispatch)({mapClass:"centerPoint popUp",cityName:t,userCityName:t,cityNameDisplayed:(0,a.cutCityName)(t)})})),(0,n.dispatch)((function(t){return t.updateIndexPage})),[2]):((0,i.toast)(r.LocationPermissionToast),[2])):(t&&(0,i.toast)(r.LocationPermissionToast),[2])}}))}))}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/locateIconNew/index.js'});require("paotui/pages/index/components/locateIconNew/index.js");