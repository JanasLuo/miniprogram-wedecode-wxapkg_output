$gwx48_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_102 || [];
function gz$gwx48_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCloseBtn'])
Z([3,'onModalHidden'])
Z([3,'onClickMask'])
Z([[7],[3,'showCloseButton']])
Z([[7],[3,'visible']])
Z([[7],[3,'zIndex']])
Z([3,'Modal-info'])
Z([3,'title'])
Z([3,'subtitle'])
Z([3,'button'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_102=true;
var x=['./waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_102_1()
var oD2=_mz(z,'Layer',['bind:onClose',0,'bind:onHidden',1,'bind:onMaskClick',1,'showCloseButton',2,'visible',3,'zIndex',4],[],e,s,gg)
var lE2=_n('view')
_rz(z,lE2,'class',6,e,s,gg)
var aF2=_n('slot')
_rz(z,aF2,'name',7,e,s,gg)
_(lE2,aF2)
var tG2=_n('slot')
_rz(z,tG2,'name',8,e,s,gg)
_(lE2,tG2)
var eH2=_n('slot')
_(lE2,eH2)
var bI2=_n('slot')
_rz(z,bI2,'name',9,e,s,gg)
_(lE2,bI2)
_(oD2,lE2)
_(r,oD2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.wxml'] = [$gwx48_XC_102, './waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.wxml'] = $gwx48_XC_102( './waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.js";define("waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{visible:{type:Boolean,value:!1},showCloseButton:{type:Boolean,value:!1},className:{type:String,value:""},clickMaskClose:{type:Boolean,value:!1},zIndex:{type:String,value:""}},methods:{onClickCloseBtn:function(e){this.triggerEvent("onClose",e)},onClickMask:function(){this.properties.clickMaskClose&&this.triggerEvent("onClose",{target:"mask"})},onModalHidden:function(){this.triggerEvent("onHidden")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.js'});require("waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Modal/index.js");