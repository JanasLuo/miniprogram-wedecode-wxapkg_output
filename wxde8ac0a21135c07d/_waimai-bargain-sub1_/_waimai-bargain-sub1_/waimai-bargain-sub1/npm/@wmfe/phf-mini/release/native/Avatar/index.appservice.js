$gwx48_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_89 || [];
function gz$gwx48_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'Avatar-wrapper smooth-corner Avatar-wrapper-'],[[7],[3,'size']],[3,' '],[[7],[3,'className']]])
Z([[7],[3,'borderStyle']])
Z([3,'onLoadError'])
Z([a,[3,'Avatar '],[[7],[3,'imageClassName']]])
Z([[7],[3,'finalSrc']])
Z([3,'Avatar-border smooth-corner'])
Z([[7],[3,'borderUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_89=true;
var x=['./waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_89_1()
var o0X=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var lAY=_mz(z,'image',['binderror',2,'class',1,'src',2],[],e,s,gg)
_(o0X,lAY)
var aBY=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(o0X,aBY)
_(r,o0X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.wxml'] = [$gwx48_XC_89, './waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.wxml'] = $gwx48_XC_89( './waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.js";define("waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0},properties:{size:{type:String,value:"40"},borderType:{type:String,value:""},className:{type:String,value:""},imageClassName:{type:String,value:""},src:{type:String,value:""},defaultSrc:{type:String,value:""}},observers:{borderType:function(e){var t=this.getBorderStyle(e);this.setData({borderStyle:t})},"defaultSrc, src, isLoadError":function(e,t){var r=(this.data.isLoadError?e:t)||"https://p0.meituan.net/ingee/2f12a5e51eaab6fa2f28bd8f53f3c49042114.png";this.setData({finalSrc:r})}},data:{borderStyle:"",finalSrc:"https://p0.meituan.net/ingee/2f12a5e51eaab6fa2f28bd8f53f3c49042114.png",isLoadError:!1,borderUrl:"https://p0.meituan.net/ingee/be194eb76c782843803f6659d1deea044087.png"},methods:{getBorderStyle:function(e){var t="";switch(e){case"none":this.setData({borderUrl:"https://p0.meituan.net/ingee/be194eb76c782843803f6659d1deea044087.png"}),t="border: none !important";break;case"red":this.setData({borderUrl:"https://p0.meituan.net/travelcube/a358e85c0d958faa7f7020f4c76397c35395.png"}),t="border: none !important";break;case"gray":this.setData({borderUrl:"https://p1.meituan.net/travelcube/75b9822deb5b5cff61cbeb098071c58b5271.png"}),t="border: none !important";break;case"white":this.setData({borderUrl:"https://p0.meituan.net/travelcube/d0cda9074a29f4230a4d7141df8931573849.png"}),t="border: none !important"}return t},onLoadError:function(e){this.triggerEvent("onError",e),this.data.isLoadError||this.setData({isLoadError:!0})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.js'});require("waimai-bargain-sub1/npm/@wmfe/phf-mini/release/native/Avatar/index.js");