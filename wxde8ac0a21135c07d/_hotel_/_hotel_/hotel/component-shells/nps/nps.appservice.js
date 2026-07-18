$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'RoomId']])
Z([3,'isShowNpsModal'])
Z([[7],[3,'bizLine']])
Z([[7],[3,'checkInDate']])
Z([[7],[3,'isNotOnShowActivateModal']])
Z([1,true])
Z([[7],[3,'npsModalAction']])
Z([[7],[3,'orderId']])
Z([[7],[3,'orderStatus']])
Z([[7],[3,'pageId']])
Z(z[5])
Z([[7],[3,'sceneParam']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./hotel/component-shells/nps/nps.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var tM=_mz(z,'nps',['RoomId',0,'bind:isShowNpsModal',1,'bizLine',1,'checkInDate',2,'isNotOnShowActivateModal',3,'isOnShowActiveQuetion',4,'npsModalAction',5,'orderId',6,'orderStatus',7,'pageId',8,'questionOneByOne',9,'sceneParam',10],[],e,s,gg)
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/component-shells/nps/nps.wxml'] = [$gwx35_XC_0, './hotel/component-shells/nps/nps.wxml'];else __wxAppCode__['hotel/component-shells/nps/nps.wxml'] = $gwx35_XC_0( './hotel/component-shells/nps/nps.wxml' );
	;__wxRoute = "hotel/component-shells/nps/nps";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/component-shells/nps/nps.js";define("hotel/component-shells/nps/nps.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{pageId:{type:Number},poiId:{type:Number},checkInDate:{type:String,value:""},bizLine:{type:Number,value:2},orderStatus:{type:Number,value:-999},sceneParam:{type:Object},isNotOnShowActivateModal:{type:Boolean,value:!0},npsModalAction:{type:Boolean,value:!1},RoomId:{type:Number},orderId:{type:String,value:""}},methods:{isShowNpsModal:function(){this.triggerEvent("isShowNpsModal")}}});
},{isPage:false,isComponent:true,currentFile:'hotel/component-shells/nps/nps.js'});require("hotel/component-shells/nps/nps.js");