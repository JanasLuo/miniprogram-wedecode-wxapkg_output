$gwx46_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_101 || [];
function gz$gwx46_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'selectUtils']],[3,'touchmove']])
Z([3,'scroll-view'])
Z([[7],[3,'toView']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_101=true;
var x=['./pepper/pages/index/components/selectBar/businessArea/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_101_1()
var bM4B=_mz(z,'scroll-view',['enhanced',-1,'scrollY',-1,'bindtouchmove',0,'class',1,'scrollIntoView',1],[],e,s,gg)
_(r,bM4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/index/components/selectBar/businessArea/index.wxml'] = [$gwx46_XC_101, './pepper/pages/index/components/selectBar/businessArea/index.wxml'];else __wxAppCode__['pepper/pages/index/components/selectBar/businessArea/index.wxml'] = $gwx46_XC_101( './pepper/pages/index/components/selectBar/businessArea/index.wxml' );
	;__wxRoute = "pepper/pages/index/components/selectBar/businessArea/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/index/components/selectBar/businessArea/index.js";define("pepper/pages/index/components/selectBar/businessArea/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../utils/pepperGetApp"),t=require("../utils"),r=null;Component({properties:{list:{type:Array,value:[]},selectId:{type:String,value:null},secondSelectId:{type:String,value:null}},data:{navigators:[],toView:null,currentArea:null},created:function(){r=null!=r?r:(0,e.getPepperApp)()},ready:function(){var e=this.data,r=e.list,n=e.selectId,l=e.secondSelectId,i=null==r?void 0:r.map((function(e){return e.groupName})),a=(0,t.getBigLetters)();console.log("bigLetters",a,i),i=i.filter((function(e){return e&&(null==a?void 0:a.includes(e))}));var u=null,o="";n&&l&&(null==r||r.forEach((function(e){var t=null==e?void 0:e.areaList.find((function(e){return(null==e?void 0:e.districtId)===n&&(null==e?void 0:e.areaId)===l}));console.log("area",t),t&&(u=t,o="area".concat(l))}))),this.setData({navigators:i,currentArea:u,toView:o})},methods:{scrollToMe:function(e){var t,r=(null===(t=null==e?void 0:e.currentTarget)||void 0===t?void 0:t.dataset).id;this.setData({toView:r})},handleTap:function(e){var t,r=null===(t=null==e?void 0:e.currentTarget)||void 0===t?void 0:t.dataset,n=r.info,l=r.index;console.log("handleTap",n);var i=this.data.currentArea;(null==i?void 0:i.districtId)===(null==n?void 0:n.districtId)&&(null==i?void 0:i.areaId)===(null==n?void 0:n.areaId)||(this.setData({currentArea:n}),this.triggerEvent("change",{index:l,info:n}))}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/index/components/selectBar/businessArea/index.js'});require("pepper/pages/index/components/selectBar/businessArea/index.js");