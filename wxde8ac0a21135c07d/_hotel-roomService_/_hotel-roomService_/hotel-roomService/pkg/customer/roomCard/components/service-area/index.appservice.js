$gwx34_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_83 || [];
function gz$gwx34_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[8],'serviceList',[[7],[3,'coreServiceList']]],[[8],'extensionRedPointClass',[[7],[3,'extensionRedPointClass']]]],[[8],'currTagIdxMap',[[7],[3,'currTagIdxMap']]]])
Z([3,'serviceItems'])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_83=true;
var x=['./hotel-roomService/pkg/customer/roomCard/components/service-area/index.wxml','serviceItems.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_83_1()
var fQ5=e_[x[0]].i
_ai(fQ5,x[1],e_,x[0],1,1)
var cR5=_v()
_(r,cR5)
var hS5=_oz(z,1,e,s,gg)
var oT5=_gd(x[0],hS5,e_,d_)
if(oT5){
var cU5=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cR5.wxXCkey=3
oT5(cU5,cU5,cR5,gg)
gg.f=cur_globalf
}
else _w(hS5,x[0],1,100)
fQ5.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/service-area/index.wxml'] = [$gwx34_XC_83, './hotel-roomService/pkg/customer/roomCard/components/service-area/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/service-area/index.wxml'] = $gwx34_XC_83( './hotel-roomService/pkg/customer/roomCard/components/service-area/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/components/service-area/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/components/service-area/index.js";define("hotel-roomService/pkg/customer/roomCard/components/service-area/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");function e(){return(e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t}).apply(this,arguments)}Component({properties:{extensionClick:{type:Boolean},coreServiceList:{type:Array,value:[]},extensionRedPointClass:{type:String}},data:{tagLengthMap:{},currTagIdxMap:{},tagAnimationInterval:null},attached:function(){this.data.coreServiceList.length&&this.initTagAnimation(this.data.coreServiceList)},ready:function(){var e=this;t.Nifty.Core.helper.getSelectQueryBySelector(this,"#extension").then((function(t){t&&e.triggerEvent("setEleClosePosition",t)}))},detached:function(){clearInterval(this.tagAnimationInterval),this.tagAnimationInterval=null},methods:{initTagAnimation:function(t){var n=this,a={},i={};t.forEach((function(t){var e=t.tagInfoList,n=t.kitId;e&&(a[n]=e.length-1,i[n]=0)})),this.setData({tagLengthMap:a,currTagIdxMap:i}),this.tagAnimationInterval&&clearInterval(this.tagAnimationInterval),this.tagAnimationInterval=setInterval((function(){var t=n.data.currTagIdxMap,a=n.data.tagLengthMap;Object.keys(t).forEach((function(e){var n=t[e];++n>a[e]&&(n=0),t[e]=n})),n.setData({currTagIdxMap:e({},t)})}),2e3)},serviceTap:function(t){this.triggerEvent("onServiceTap",t)}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/components/service-area/index.js'});require("hotel-roomService/pkg/customer/roomCard/components/service-area/index.js");