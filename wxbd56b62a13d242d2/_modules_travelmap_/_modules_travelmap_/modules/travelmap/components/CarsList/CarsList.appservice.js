$gwx18_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_1 || [];
function gz$gwx18_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'mergedCars']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_1=true;
var x=['./modules/travelmap/components/CarsList/CarsList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_1_1()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/components/CarsList/CarsList.wxml'] = [$gwx18_XC_1, './modules/travelmap/components/CarsList/CarsList.wxml'];else __wxAppCode__['modules/travelmap/components/CarsList/CarsList.wxml'] = $gwx18_XC_1( './modules/travelmap/components/CarsList/CarsList.wxml' );
	;__wxRoute = "modules/travelmap/components/CarsList/CarsList";__wxRouteBegin = true;__wxAppCurrentFile__="modules/travelmap/components/CarsList/CarsList.js";define("modules/travelmap/components/CarsList/CarsList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray");Component({properties:{cars:{type:Array,value:[],observer:function(t){var r=[];r=this.data.showPhone?[{wecarId:"",plate:"我的手机",v2CarLogoImg:"https://3gimg.qq.com/pcmap/tx_sinan/icon/travelmap-phone.png"}].concat(e(t)):e(t);var a=[],n=[];r.forEach((function(e,t){n.push(e),2!==n.length&&t!==r.length-1||(a.push(n),n=[])})),this.setData({mergedCars:a})}},title:{type:String,value:"选择加入集结的方式"},showPhone:{type:Boolean,value:!1}},data:{currentSwiper:0,mergedCars:[]},methods:{clickCar:function(e){var t=e.currentTarget.dataset.wecarId;this.triggerEvent("car-clicked",t)},onSwiperChange:function(e){"touch"===e.detail.source&&this.setData({currentSwiper:e.detail.current})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onSwiperChange",type:"bind:change"},{name:"clickCar",type:"bind:tap"}],tmsComponentName:"CarsList"});
},{isPage:false,isComponent:true,currentFile:'modules/travelmap/components/CarsList/CarsList.js'});require("modules/travelmap/components/CarsList/CarsList.js");