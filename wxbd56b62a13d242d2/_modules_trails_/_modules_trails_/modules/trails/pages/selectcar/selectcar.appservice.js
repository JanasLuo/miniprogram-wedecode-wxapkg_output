$gwx17_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_39 || [];
function gz$gwx17_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'发送位置到车'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'supports']]],[[2,'==='],[[6],[[7],[3,'myCars']],[3,'length']],[1,0]]])
Z([[2,'>'],[[6],[[7],[3,'myCars']],[3,'length']],[1,0]])
Z([[7],[3,'addrName']])
Z([[7],[3,'address']])
Z([3,'page-body'])
Z([[7],[3,'lat']])
Z([[7],[3,'lng']])
Z([[7],[3,'myCars']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_39=true;
var x=['./modules/trails/pages/selectcar/selectcar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_39_1()
var tIL=_mz(z,'tms-navbar',['backgroundColor',0,'title',1],[],e,s,gg)
_(r,tIL)
var aHL=_v()
_(r,aHL)
if(_oz(z,2,e,s,gg)){aHL.wxVkey=1
var eJL=_v()
_(aHL,eJL)
if(_oz(z,3,e,s,gg)){eJL.wxVkey=1
}
var bKL=_v()
_(aHL,bKL)
if(_oz(z,4,e,s,gg)){bKL.wxVkey=1
var oLL=_mz(z,'mycars',['addrName',5,'address',1,'class',2,'lat',3,'lng',4,'myCars',5],[],e,s,gg)
_(bKL,oLL)
}
eJL.wxXCkey=1
bKL.wxXCkey=1
bKL.wxXCkey=3
}
var xML=_n('protocol-modal')
_(r,xML)
aHL.wxXCkey=1
aHL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/selectcar/selectcar.wxml'] = [$gwx17_XC_39, './modules/trails/pages/selectcar/selectcar.wxml'];else __wxAppCode__['modules/trails/pages/selectcar/selectcar.wxml'] = $gwx17_XC_39( './modules/trails/pages/selectcar/selectcar.wxml' );
	;__wxRoute = "modules/trails/pages/selectcar/selectcar";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/selectcar/selectcar.js";define("modules/trails/pages/selectcar/selectcar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t){if(t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var r=e();if(r&&r.has(t))return r.get(t);var n={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if(Object.prototype.hasOwnProperty.call(t,o)){var s=a?Object.getOwnPropertyDescriptor(t,o):null;s&&(s.get||s.set)?Object.defineProperty(n,o,s):n[o]=t[o]}n.default=t,r&&r.set(t,n);return n}(require("./utils"));function e(){if("function"!=typeof WeakMap)return null;var t=new WeakMap;return e=function(){return t},t}Page({data:{cdn:"https://static.img.tai.qq.com/mp/trails/selectcar/",loading:!0,lat:0,lng:0,addrName:"",address:"",from:"",myCars:[]},onLoad:function(t){this.setData({lat:Number(t.lat),lng:Number(t.lng),addrName:t.name,address:t.address,from:t.from})},onShow:function(){var e=this;t.getMyCars().then((function(r){e.setData({myCars:r,loading:!1}),0===r.length?t.report({26:"E",27:"E034"}):t.report({26:"E",27:"E033",30:r.length})}))},onSupports:function(){wx.navigateTo({url:"/modules/trails/pages/supportcars/supportcars"})},tmsAutoReport:!0,tmsReportEvents:[{name:"onSupports",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/selectcar/selectcar.js'});require("modules/trails/pages/selectcar/selectcar.js");